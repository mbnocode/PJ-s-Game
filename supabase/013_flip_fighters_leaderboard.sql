-- Flip Fighters leaderboard: one row per PJ's Game account (their best fighter's numbers).
-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run. (Needs 010, 011 and 012 first.)
--
-- Same safety as the saves: the game only sends its 12-hour pass (account_token from 011), never a password.
-- ff_board_post can only write your own row; ff_board_top only shows fighter name, username, world and the numbers.
create table if not exists public.flip_fighters_board (
  username   text primary key references public.accounts(username) on delete cascade,
  fighter    text not null default '',
  power      double precision not null default 0,
  rebirths   integer not null default 0,
  best_combo integer not null default 0,
  bosses     integer not null default 0,
  world      integer not null default 1,
  tower      integer not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.flip_fighters_board add column if not exists tower integer not null default 0;
alter table public.flip_fighters_board enable row level security;   -- (no policies on purpose)
revoke all on public.flip_fighters_board from anon, authenticated;

create or replace function public.ff_board_post(p_token text, p_name text, p_power double precision, p_rebirths integer, p_combo integer, p_bosses integer, p_world integer, p_tower integer default 0)
returns jsonb language plpgsql security definer set search_path = public as $$
declare u text := token_user(p_token);
begin
  if u is null then return jsonb_build_object('error', 'sign in again'); end if;
  insert into flip_fighters_board (username, fighter, power, rebirths, best_combo, bosses, world, tower, updated_at)
  values (u, left(coalesce(p_name, ''), 16), greatest(0, coalesce(p_power, 0)), greatest(0, coalesce(p_rebirths, 0)), least(1000, greatest(0, coalesce(p_combo, 0))),
          greatest(0, coalesce(p_bosses, 0)), least(11, greatest(1, coalesce(p_world, 1))), least(100000, greatest(0, coalesce(p_tower, 0))), now())
  on conflict (username) do update set
    fighter = excluded.fighter,
    power = greatest(flip_fighters_board.power, excluded.power),            -- keeps your best (rebirths reset strength)
    rebirths = greatest(flip_fighters_board.rebirths, excluded.rebirths),
    best_combo = greatest(flip_fighters_board.best_combo, excluded.best_combo),
    bosses = greatest(flip_fighters_board.bosses, excluded.bosses),
    world = greatest(flip_fighters_board.world, excluded.world),
    tower = greatest(flip_fighters_board.tower, excluded.tower),
    updated_at = now();
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.ff_board_top(p_sort text)
returns jsonb language sql security definer set search_path = public as $$
  select coalesce(jsonb_agg(row_to_json(t)), '[]'::jsonb) from (
    select username, fighter, power, rebirths, best_combo, bosses, world, tower from flip_fighters_board
    order by case coalesce(p_sort, 'power')
      when 'rebirths' then rebirths::double precision
      when 'combo' then best_combo::double precision
      when 'bosses' then bosses::double precision
      when 'tower' then tower::double precision
      else power end desc, updated_at asc
    limit 25
  ) t;
$$;

drop function if exists public.ff_board_post(text, text, double precision, integer, integer, integer, integer);
revoke all on function public.ff_board_post(text, text, double precision, integer, integer, integer, integer, integer) from public;
revoke all on function public.ff_board_top(text) from public;
grant execute on function public.ff_board_post(text, text, double precision, integer, integer, integer, integer, integer) to anon, authenticated;
grant execute on function public.ff_board_top(text) to anon, authenticated;
