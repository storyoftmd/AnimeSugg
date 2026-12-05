-- AnimeScout: weekly boss raid and prediction capsules.
-- Paste all of this into Supabase → SQL Editor → Run. It's safe to run more than once.

/* ---------- Weekly boss raid ---------- */
-- every action deals a little damage; each kind has a daily limit so nobody can spam the boss
create table if not exists public.raid_hits (
  week int not null,
  user_id uuid not null references auth.users on delete cascade,
  kind text not null,
  day date not null default ((now() at time zone 'utc')::date),
  n int not null default 0,
  primary key (week, user_id, kind, day)
);
alter table public.raid_hits enable row level security;
revoke all on public.raid_hits from anon, authenticated;

create or replace function public.raid_dmg(k text) returns table (dmg int, cap int)
language sql immutable set search_path = '' as $$
  select v.dmg, v.cap from (values
    ('episode', 5, 8), ('quests', 40, 1), ('vote', 5, 5), ('take', 2, 10), ('pull', 8, 1),
    ('expedition', 15, 3), ('duel', 6, 5), ('fortune', 10, 1), ('predict', 8, 3), ('emoji', 10, 1)
  ) as v(kind, dmg, cap) where v.kind = k;
$$;

create or replace function public.raid_week() returns int
language sql stable set search_path = '' as $$
  select floor(extract(epoch from (now() - timestamptz '2026-11-30 00:00:00+00')) / 604800)::int;
$$;

create or replace function public.raid_hit(k text) returns int
language plpgsql security definer set search_path = '' as $$
declare d int; c int; cur int;
begin
  if auth.uid() is null then return 0; end if;
  if exists (select 1 from public.profiles x where x.id = auth.uid() and x.banned) then return 0; end if;
  select r.dmg, r.cap into d, c from public.raid_dmg(k) r;
  if d is null then raise exception 'Unknown action.'; end if;
  insert into public.raid_hits (week, user_id, kind) values (public.raid_week(), auth.uid(), k) on conflict do nothing;
  update public.raid_hits h set n = h.n + 1
    where h.week = public.raid_week() and h.user_id = auth.uid() and h.kind = k and h.day = (now() at time zone 'utc')::date and h.n < c
    returning h.n into cur;
  return case when cur is null then 0 else d end;
end $$;

create or replace function public.raid_status(w int)
returns table (total int, heroes int, mine int, top jsonb)
language sql stable security definer set search_path = '' as $$
  with per as (
    select h.user_id, sum(h.n * coalesce((select r.dmg from public.raid_dmg(h.kind) r), 0))::int as dmg
    from public.raid_hits h where h.week = w group by h.user_id
  ), named as (
    select per.*, p.username, p.avatar from per left join public.profiles p on p.id = per.user_id where not coalesce(p.banned, false)
  )
  select coalesce((select sum(dmg) from named), 0)::int,
         (select count(*) from named where dmg > 0)::int,
         coalesce((select dmg from named where user_id = auth.uid()), 0)::int,
         coalesce((select jsonb_agg(jsonb_build_object('u', username, 'a', avatar, 'd', dmg) order by dmg desc) from (select * from named where username is not null order by dmg desc limit 10) t), '[]'::jsonb);
$$;

/* ---------- Prediction capsules ---------- */
create table if not exists public.predictions (
  id bigint generated always as identity primary key,
  anime_id int not null,
  user_id uuid not null references auth.users on delete cascade,
  body text not null check (char_length(body) between 6 and 120),
  reveal_at timestamptz not null,
  hidden boolean not null default false,
  created_at timestamptz not null default now(),
  unique (anime_id, user_id)
);
create table if not exists public.prediction_votes (
  pred_id bigint not null references public.predictions on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  right_call boolean not null,
  primary key (pred_id, user_id)
);
alter table public.predictions enable row level security;
alter table public.prediction_votes enable row level security;
revoke all on public.predictions, public.prediction_votes from anon, authenticated;

create or replace function public.predict_add(aid int, b text, reveal timestamptz) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'Please sign in to seal a prediction.'; end if;
  if exists (select 1 from public.profiles x where x.id = auth.uid() and x.banned) then raise exception 'Not allowed.'; end if;
  b := btrim(b);
  if char_length(b) < 6 or char_length(b) > 120 then raise exception 'Predictions are 6 to 120 characters.'; end if;
  if public.has_slur(b) then raise exception 'Please keep it friendly.'; end if;
  if reveal < now() + interval '1 day' or reveal > now() + interval '400 days' then raise exception 'That reveal date doesn''t look right.'; end if;
  insert into public.predictions (anime_id, user_id, body, reveal_at) values (aid, auth.uid(), b, reveal)
  on conflict (anime_id, user_id) do update set body = excluded.body, created_at = now()
    where public.predictions.reveal_at > now();
end $$;

-- before the reveal you only see your own capsule (and how many are sealed); after it, everyone's
create or replace function public.predict_list(aid int)
returns table (id bigint, body text, username text, avatar jsonb, reveal_at timestamptz, revealed boolean, mine boolean, sealed int, yes int, no int, my_vote boolean)
language sql stable security definer set search_path = '' as $$
  select p.id, case when p.reveal_at <= now() or p.user_id = auth.uid() then p.body end, pr.username, pr.avatar, p.reveal_at, p.reveal_at <= now(),
    coalesce(p.user_id = auth.uid(), false),
    (select count(*) from public.predictions q where q.anime_id = aid and not q.hidden)::int,
    (select count(*) from public.prediction_votes v where v.pred_id = p.id and v.right_call)::int,
    (select count(*) from public.prediction_votes v where v.pred_id = p.id and not v.right_call)::int,
    (select v.right_call from public.prediction_votes v where v.pred_id = p.id and v.user_id = auth.uid())
  from public.predictions p join public.profiles pr on pr.id = p.user_id
  where p.anime_id = aid and not p.hidden and not pr.banned and (p.reveal_at <= now() or p.user_id = auth.uid())
  order by (select count(*) from public.prediction_votes v where v.pred_id = p.id and v.right_call) desc, p.created_at
  limit 60;
$$;

create or replace function public.predict_count(aid int) returns int
language sql stable security definer set search_path = '' as $$
  select count(*)::int from public.predictions p where p.anime_id = aid and not p.hidden;
$$;

create or replace function public.predict_vote(pid bigint, ok boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'Please sign in to vote.'; end if;
  if not exists (select 1 from public.predictions p where p.id = pid and p.reveal_at <= now() and not p.hidden) then raise exception 'That capsule isn''t open yet.'; end if;
  insert into public.prediction_votes (pred_id, user_id, right_call) values (pid, auth.uid(), ok)
  on conflict (pred_id, user_id) do update set right_call = excluded.right_call;
end $$;

revoke execute on function public.raid_hit(text), public.predict_add(int, text, timestamptz), public.predict_vote(bigint, boolean) from public, anon;
grant execute on function public.raid_hit(text), public.predict_add(int, text, timestamptz), public.predict_vote(bigint, boolean) to authenticated;
grant execute on function public.raid_status(int), public.raid_week(), public.raid_dmg(text), public.predict_list(int), public.predict_count(int) to anon, authenticated;
