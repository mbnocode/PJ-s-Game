-- PJ's Game: fix big scores being turned away from the leaderboard.
-- The Sunken Kingdom levels had no score limit of their own, so they used the 3,000,000 default,
-- and a winning game a little over 3 million got "bad score". This gives every level plenty of room.
-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run.

-- 1. World 2: the Sunken Kingdom (waves per level, and a roomy score limit).
insert into public.level_rules (level, waves, max_score) values
  ('coralreef', 30, 15000000),
  ('kelpforest', 30, 15000000),
  ('clambay', 30, 15000000),
  ('piratecove', 30, 15000000),
  ('skullisland', 30, 15000000),
  ('ghostship', 30, 15000000),
  ('steamfields', 30, 15000000),
  ('blacksmoker', 30, 15000000),
  ('seavolcano', 30, 15000000),
  ('poseidongates', 35, 15000000),
  ('crystalpalace', 35, 15000000),
  ('atlantisthrone', 35, 15000000),
  ('twilightdrop', 37, 15000000),
  ('midnighttrench', 37, 15000000),
  ('abyss', 40, 15000000)
on conflict (level) do update set waves = excluded.waves, max_score = excluded.max_score;

-- 2. World 1: all the upgrades and skins make scores bigger than when these limits were set, so triple them.
update public.level_rules set max_score = max_score * 3 where level not in
  ('coralreef','kelpforest','clambay','piratecove','skullisland','ghostship','steamfields','blacksmoker','seavolcano',
   'poseidongates','crystalpalace','atlantisthrone','twilightdrop','midnighttrench','abyss','infinity');

-- 3. A brand-new level with no row yet gets a much bigger default limit (was 3,000,000).
create or replace function public.update_progress(p_id uuid, p_secret uuid, p_wave int, p_health int, p_status text, p_score int, p_stars int)
returns void language plpgsql security definer set search_path = public as $$
declare pl players%rowtype; rule level_rules%rowtype; waves int; cap int; secs numeric;
begin
  select * into pl from players where players.id = p_id and players.secret = p_secret and players.status = 'playing';
  if not found then return; end if;
  if p_status not in ('playing', 'won', 'lost') then raise exception 'bad status'; end if;
  select * into rule from level_rules where level_rules.level = pl.level;
  waves := coalesce(rule.waves, 99); cap := coalesce(rule.max_score, 50000000);
  secs := extract(epoch from (now() - pl.created_at));
  if p_wave < pl.wave or (rule.level is not null and p_wave > waves) then raise exception 'bad wave'; end if;
  if p_wave > floor(secs / 2) + 1 then raise exception 'too fast'; end if;
  if p_score < 0 or p_score > cap then raise exception 'bad score'; end if;
  if p_status = 'won' and rule.level is not null and p_wave < waves then raise exception 'not finished'; end if;
  update players
     set wave = p_wave, health = greatest(0, least(p_health, 1000)), status = p_status, score = p_score,
         stars = case when p_status = 'won' then greatest(0, least(p_stars, 3)) else 0 end, updated_at = now()
   where players.id = p_id;
end $$;
