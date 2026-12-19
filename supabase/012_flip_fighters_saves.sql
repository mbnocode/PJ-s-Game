-- Flip Fighters: keep Flip Fighters saves (2 slots) in your PJ's Game account, so they follow you to any computer.
-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run. (Needs 010_accounts.sql and 011_dragon_isle_saves.sql first.)
--
-- Same safety as Dragon Isle: the game only gets the 12-hour pass from account_token (011), never your password,
-- and the pass can only read and write your own saves. Nobody can read the table directly.
create table if not exists public.flip_fighters_saves (
  username   text primary key references public.accounts(username) on delete cascade,
  save       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.flip_fighters_saves enable row level security;   -- (no policies on purpose)
revoke all on public.flip_fighters_saves from anon, authenticated;

create or replace function public.ff_load(p_token text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare u text := token_user(p_token); s flip_fighters_saves%rowtype;
begin
  if u is null then return jsonb_build_object('error', 'sign in again'); end if;
  select * into s from flip_fighters_saves where username = u;
  return jsonb_build_object('username', u, 'save', coalesce(s.save, '{}'::jsonb), 'updated_at', s.updated_at);
end $$;

create or replace function public.ff_save(p_token text, p_save jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare u text := token_user(p_token); t timestamptz := now();
begin
  if u is null then return jsonb_build_object('error', 'sign in again'); end if;
  if pg_column_size(p_save) > 500000 then raise exception 'save is too big'; end if;
  insert into flip_fighters_saves (username, save, updated_at) values (u, coalesce(p_save, '{}'::jsonb), t)
    on conflict (username) do update set save = excluded.save, updated_at = t;
  return jsonb_build_object('updated_at', t);
end $$;

revoke all on function public.ff_load(text) from public;
revoke all on function public.ff_save(text, jsonb) from public;
grant execute on function public.ff_load(text) to anon, authenticated;
grant execute on function public.ff_save(text, jsonb) to anon, authenticated;
