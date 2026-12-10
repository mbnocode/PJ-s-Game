-- Dragon Isle: keep Dragon Isle saves in your PJ's Game account, so they follow you to any computer.
-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run. (Needs 010_accounts.sql first.)
--
-- How it stays safe:
--  * PJ's Game checks your password (account_check from 010) and gets a "pass" (a random token) that lasts 12 hours.
--  * Dragon Isle only ever gets that token, never your password. The token can only read and write Dragon Isle saves.
--  * Nobody can read the tables directly; the game only uses the functions below.
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.account_tokens (
  token      text primary key,
  username   text not null references public.accounts(username) on delete cascade,
  expires_at timestamptz not null
);
create index if not exists account_tokens_user on public.account_tokens(username);
alter table public.account_tokens enable row level security;   -- (no policies on purpose)
revoke all on public.account_tokens from anon, authenticated;

create table if not exists public.dragon_isle_saves (
  username   text primary key references public.accounts(username) on delete cascade,
  save       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.dragon_isle_saves enable row level security;   -- (no policies on purpose)
revoke all on public.dragon_isle_saves from anon, authenticated;

-- password -> a 12-hour pass for Dragon Isle (a wrong password returns {"error": ...} so the wrong-tries counter is kept)
create or replace function public.account_token(p_username text, p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare u text; t text := encode(gen_random_bytes(24), 'hex'); e timestamptz := now() + interval '12 hours';
begin
  u := account_check(p_username, p_password);
  if u is null then return jsonb_build_object('error', 'wrong username or password'); end if;
  delete from account_tokens where username = u and expires_at < now();
  if (select count(*) from account_tokens where username = u) >= 20 then
    delete from account_tokens where token in (select token from account_tokens where username = u order by expires_at limit 10);
  end if;
  insert into account_tokens (token, username, expires_at) values (t, u, e);
  return jsonb_build_object('token', t, 'expires_at', e);
end $$;

create or replace function public.token_user(p_token text)
returns text language sql security definer set search_path = public as $$
  select username from account_tokens where token = p_token and expires_at > now()
$$;
revoke all on function public.token_user(text) from public, anon, authenticated;

create or replace function public.di_load(p_token text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare u text := token_user(p_token); s dragon_isle_saves%rowtype;
begin
  if u is null then return jsonb_build_object('error', 'sign in again'); end if;
  select * into s from dragon_isle_saves where username = u;
  return jsonb_build_object('username', u, 'save', coalesce(s.save, '{}'::jsonb), 'updated_at', s.updated_at);
end $$;

create or replace function public.di_save(p_token text, p_save jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare u text := token_user(p_token); t timestamptz := now();
begin
  if u is null then return jsonb_build_object('error', 'sign in again'); end if;
  if pg_column_size(p_save) > 900000 then raise exception 'save is too big'; end if;
  insert into dragon_isle_saves (username, save, updated_at) values (u, coalesce(p_save, '{}'::jsonb), t)
    on conflict (username) do update set save = excluded.save, updated_at = t;
  return jsonb_build_object('updated_at', t);
end $$;

revoke all on function public.account_token(text, text) from public;
revoke all on function public.di_load(text) from public;
revoke all on function public.di_save(text, jsonb) from public;
grant execute on function public.account_token(text, text) to anon, authenticated;
grant execute on function public.di_load(text) to anon, authenticated;
grant execute on function public.di_save(text, jsonb) to anon, authenticated;
