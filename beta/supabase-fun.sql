-- AnimeScout: weekly bracket battles, hype moments and card gifts.
-- Paste all of this into Supabase → SQL Editor → Run. It's safe to run more than once.
-- Everything goes through the functions below; nobody can read or write these tables directly.

/* ---------- Weekly bracket battles ---------- */
create table if not exists public.bracket_votes (
  week int not null,
  round smallint not null check (round between 0 and 3),
  match smallint not null check (match between 0 and 7),
  pick smallint not null check (pick in (0, 1)),
  user_id uuid not null references auth.users on delete cascade,
  created_at timestamptz not null default now(),
  primary key (week, round, match, user_id)
);
alter table public.bracket_votes enable row level security;
revoke all on public.bracket_votes from anon, authenticated;

-- week 0 starts Monday 30 Nov 2026 (UTC). Rounds: Mon–Tue = 0, Wed–Thu = 1, Fri = 2, Sat = 3, Sun = results.
create or replace function public.bracket_now() returns table (week int, round int)
language sql stable set search_path = '' as $$
  select floor(extract(epoch from (now() - timestamptz '2026-11-30 00:00:00+00')) / 604800)::int,
    case extract(isodow from (now() at time zone 'utc'))::int when 1 then 0 when 2 then 0 when 3 then 1 when 4 then 1 when 5 then 2 when 6 then 3 else 4 end;
$$;

create or replace function public.bracket_vote(m int, p int) returns void
language plpgsql security definer set search_path = '' as $$
declare w int; r int;
begin
  if auth.uid() is null then raise exception 'Please sign in to vote.'; end if;
  if exists (select 1 from public.profiles x where x.id = auth.uid() and x.banned) then raise exception 'Not allowed.'; end if;
  select b.week, b.round into w, r from public.bracket_now() b;
  if r > 3 then raise exception 'Voting is closed. A new bracket starts Monday.'; end if;
  if m < 0 or m >= (8 >> r) or p not in (0, 1) then raise exception 'That vote is not valid.'; end if;
  insert into public.bracket_votes (week, round, match, pick, user_id) values (w, r, m, p, auth.uid())
  on conflict (week, round, match, user_id) do update set pick = excluded.pick, created_at = now();
end $$;

create or replace function public.bracket_results(w int)
returns table (round smallint, match smallint, pick smallint, n int, mine boolean)
language sql stable security definer set search_path = '' as $$
  select v.round, v.match, v.pick, count(*)::int, coalesce(bool_or(v.user_id = auth.uid()), false)
  from public.bracket_votes v left join public.profiles p on p.id = v.user_id
  where v.week = w and not coalesce(p.banned, false)
  group by v.round, v.match, v.pick;
$$;

/* ---------- Hype moments ---------- */
create table if not exists public.hype (
  anime_id int not null,
  ep smallint not null check (ep between 1 and 3000),
  sec int not null check (sec between 0 and 36000 and sec % 30 = 0),
  emoji text not null check (emoji in ('fire', 'cry', 'laugh', 'shock')),
  user_id uuid not null references auth.users on delete cascade,
  created_at timestamptz not null default now(),
  primary key (anime_id, ep, sec, user_id)
);
create index if not exists hype_ep on public.hype (anime_id, ep);
alter table public.hype enable row level security;
revoke all on public.hype from anon, authenticated;

create or replace function public.hype_add(aid int, e int, s int, emo text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'Please sign in to add a moment.'; end if;
  if exists (select 1 from public.profiles x where x.id = auth.uid() and x.banned) then raise exception 'Not allowed.'; end if;
  if (select count(*) from public.hype h where h.anime_id = aid and h.ep = e and h.user_id = auth.uid()) >= 5
    and not exists (select 1 from public.hype h where h.anime_id = aid and h.ep = e and h.sec = s - s % 30 and h.user_id = auth.uid())
    then raise exception 'You can mark up to 5 moments per episode. Remove one first.'; end if;
  insert into public.hype (anime_id, ep, sec, emoji, user_id) values (aid, e, s - s % 30, emo, auth.uid())
  on conflict (anime_id, ep, sec, user_id) do update set emoji = excluded.emoji, created_at = now();
end $$;

create or replace function public.hype_remove(aid int, e int, s int) returns void
language sql security definer set search_path = '' as $$
  delete from public.hype h where h.anime_id = aid and h.ep = e and h.sec = s and h.user_id = auth.uid();
$$;

create or replace function public.hype_chart(aid int, e int)
returns table (sec int, emoji text, n int, mine boolean)
language sql stable security definer set search_path = '' as $$
  select h.sec, h.emoji, count(*)::int, coalesce(bool_or(h.user_id = auth.uid()), false)
  from public.hype h left join public.profiles p on p.id = h.user_id
  where h.anime_id = aid and h.ep = e and not coalesce(p.banned, false)
  group by h.sec, h.emoji;
$$;

create or replace function public.hype_eps(aid int)
returns table (ep int, n int)
language sql stable security definer set search_path = '' as $$
  select h.ep::int, count(*)::int from public.hype h left join public.profiles p on p.id = h.user_id
  where h.anime_id = aid and not coalesce(p.banned, false) group by h.ep;
$$;

/* ---------- Card gifts (send a duplicate card to a friend) ---------- */
create table if not exists public.card_gifts (
  id bigint generated always as identity primary key,
  from_user uuid not null references auth.users on delete cascade,
  to_user uuid not null references auth.users on delete cascade,
  card jsonb not null check (length(card::text) < 700),
  created_at timestamptz not null default now()
);
create index if not exists card_gifts_to on public.card_gifts (to_user);
alter table public.card_gifts enable row level security;
revoke all on public.card_gifts from anon, authenticated;

create or replace function public.gift_card(to_name text, c jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare t uuid;
begin
  if auth.uid() is null then raise exception 'Please sign in first.'; end if;
  select x.id into t from public.profiles x where lower(x.username) = lower(to_name);
  if t is null then raise exception 'No one by that name.'; end if;
  if not public.is_friend(auth.uid(), t) then raise exception 'You can only send cards to friends.'; end if;
  if (select count(*) from public.card_gifts g where g.from_user = auth.uid() and g.created_at > now() - interval '1 day') >= 20
    then raise exception 'That''s a lot of gifts today. Try again tomorrow.'; end if;
  insert into public.card_gifts (from_user, to_user, card) values (auth.uid(), t, c);
end $$;

create or replace function public.claim_gifts() returns table (from_name text, card jsonb)
language sql security definer set search_path = '' as $$
  with d as (delete from public.card_gifts g where g.to_user = auth.uid() returning g.from_user, g.card)
  select p.username, d.card from d left join public.profiles p on p.id = d.from_user;
$$;

revoke execute on function public.bracket_vote(int, int), public.hype_add(int, int, int, text), public.hype_remove(int, int, int),
  public.gift_card(text, jsonb), public.claim_gifts() from public, anon;
grant execute on function public.bracket_vote(int, int), public.hype_add(int, int, int, text), public.hype_remove(int, int, int),
  public.gift_card(text, jsonb), public.claim_gifts() to authenticated;
grant execute on function public.bracket_results(int), public.bracket_now(), public.hype_chart(int, int), public.hype_eps(int) to anon, authenticated;
