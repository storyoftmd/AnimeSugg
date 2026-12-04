-- AnimeScout: fantasy league, dragon snacks and hot takes.
-- Paste all of this into Supabase → SQL Editor → Run. It's safe to run more than once.

/* ---------- Anime fantasy league ---------- */
create table if not exists public.league_teams (
  season text not null check (season ~ '^(WINTER|SPRING|SUMMER|FALL)-[0-9]{4}$'),
  user_id uuid not null references auth.users on delete cascade,
  picks jsonb not null check (jsonb_typeof(picks) = 'array' and jsonb_array_length(picks) between 1 and 5 and length(picks::text) < 3000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (season, user_id)
);
alter table public.league_teams enable row level security;
revoke all on public.league_teams from anon, authenticated;

-- drafting closes three weeks after the season starts (UTC)
create or replace function public.league_deadline(s text) returns timestamptz
language sql immutable set search_path = '' as $$
  select make_timestamptz(split_part(s, '-', 2)::int,
    case split_part(s, '-', 1) when 'WINTER' then 1 when 'SPRING' then 4 when 'SUMMER' then 7 else 10 end, 1, 0, 0, 0, 'UTC') + interval '21 days';
$$;

create or replace function public.league_save(s text, p jsonb) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'Please sign in to join the league.'; end if;
  if exists (select 1 from public.profiles x where x.id = auth.uid() and x.banned) then raise exception 'Not allowed.'; end if;
  if s !~ '^(WINTER|SPRING|SUMMER|FALL)-[0-9]{4}$' then raise exception 'Unknown season.'; end if;
  if now() > public.league_deadline(s) then raise exception 'The draft for this season is closed.'; end if;
  if now() < public.league_deadline(s) - interval '80 days' then raise exception 'The draft for this season hasn''t opened yet.'; end if;
  insert into public.league_teams (season, user_id, picks) values (s, auth.uid(), p)
  on conflict (season, user_id) do update set picks = excluded.picks, updated_at = now();
end $$;

create or replace function public.league_board(s text, scope text default 'all')
returns table (username text, avatar jsonb, picks jsonb, mine boolean)
language sql stable security definer set search_path = '' as $$
  select p.username, p.avatar, t.picks, t.user_id = auth.uid()
  from public.league_teams t join public.profiles p on p.id = t.user_id
  where t.season = s and not p.banned and p.username is not null
    and (scope <> 'friends' or t.user_id = auth.uid() or public.is_friend(t.user_id, auth.uid()))
  order by t.updated_at
  limit 80;
$$;

/* ---------- Dragon snacks (visit a friend's dragon once a day) ---------- */
create table if not exists public.dragon_snacks (
  from_user uuid not null references auth.users on delete cascade,
  to_user uuid not null references auth.users on delete cascade,
  day date not null default ((now() at time zone 'utc')::date),
  primary key (from_user, to_user, day)
);
create index if not exists dragon_snacks_to on public.dragon_snacks (to_user, day);
alter table public.dragon_snacks enable row level security;
revoke all on public.dragon_snacks from anon, authenticated;

create or replace function public.dragon_snack(to_name text) returns void
language plpgsql security definer set search_path = '' as $$
declare t uuid;
begin
  if auth.uid() is null then raise exception 'Please sign in first.'; end if;
  select x.id into t from public.profiles x where lower(x.username) = lower(to_name) and not x.banned;
  if t is null then raise exception 'No one by that name.'; end if;
  if t = auth.uid() then raise exception 'Your own dragon eats when you watch anime!'; end if;
  if not public.is_friend(auth.uid(), t) then raise exception 'You can only feed friends’ dragons.'; end if;
  insert into public.dragon_snacks (from_user, to_user) values (auth.uid(), t) on conflict do nothing;
end $$;

create or replace function public.snack_stats()
returns table (given int, received int, fed_me_today text[], i_fed_today text[])
language sql stable security definer set search_path = '' as $$
  select (select count(*)::int from public.dragon_snacks s where s.from_user = auth.uid()),
         (select count(*)::int from public.dragon_snacks s where s.to_user = auth.uid()),
         coalesce((select array_agg(p.username) from public.dragon_snacks s join public.profiles p on p.id = s.from_user where s.to_user = auth.uid() and s.day = (now() at time zone 'utc')::date), '{}'),
         coalesce((select array_agg(p.username) from public.dragon_snacks s join public.profiles p on p.id = s.to_user where s.from_user = auth.uid() and s.day = (now() at time zone 'utc')::date), '{}');
$$;

-- the biggest dragons among public profiles
create or replace function public.dragon_top()
returns table (username text, avatar jsonb, dragon jsonb)
language sql stable security definer set search_path = '' as $$
  select p.username, p.avatar, p.public_data -> 'dragon'
  from public.profiles p
  where p.is_public and not p.banned and p.username is not null and p.public_data ? 'dragon'
    and (p.public_data -> 'dragon' ->> 'lvl') ~ '^[0-9]{1,3}$'
  order by (p.public_data -> 'dragon' ->> 'lvl')::int desc, p.updated_at desc
  limit 10;
$$;

-- friends' feed can now say when a dragon hatches or a league team is drafted
alter table public.activity drop constraint if exists activity_kind_check;
alter table public.activity add constraint activity_kind_check check (kind in ('finished', 'started', 'rated', 'reviewed', 'streak', 'hatched', 'league'));

/* ---------- Hot takes ---------- */
create table if not exists public.hot_takes (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  body text not null check (char_length(body) between 8 and 140),
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists hot_takes_new on public.hot_takes (created_at desc);
create table if not exists public.take_votes (
  take_id bigint not null references public.hot_takes on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  agree boolean not null,
  created_at timestamptz not null default now(),
  primary key (take_id, user_id)
);
alter table public.hot_takes enable row level security;
alter table public.take_votes enable row level security;
revoke all on public.hot_takes, public.take_votes from anon, authenticated;

create or replace function public.take_post(b text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'Please sign in to post a take.'; end if;
  if exists (select 1 from public.profiles x where x.id = auth.uid() and x.banned) then raise exception 'Not allowed.'; end if;
  b := btrim(b);
  if char_length(b) < 8 or char_length(b) > 140 then raise exception 'Takes are 8 to 140 characters.'; end if;
  if public.has_slur(b) then raise exception 'Please keep it friendly.'; end if;
  if (select count(*) from public.hot_takes t where t.user_id = auth.uid() and t.created_at > now() - interval '1 day') >= 3
    then raise exception 'Three takes a day. Come back tomorrow with more!'; end if;
  insert into public.hot_takes (user_id, body) values (auth.uid(), b);
end $$;

create or replace function public.take_vote(tid bigint, ag boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'Please sign in to vote.'; end if;
  if not exists (select 1 from public.hot_takes t where t.id = tid and not t.hidden) then raise exception 'That take is gone.'; end if;
  insert into public.take_votes (take_id, user_id, agree) values (tid, auth.uid(), ag)
  on conflict (take_id, user_id) do update set agree = excluded.agree, created_at = now();
end $$;

create or replace function public.take_delete(tid bigint) returns void
language sql security definer set search_path = '' as $$
  delete from public.hot_takes t where t.id = tid and t.user_id = auth.uid();
$$;

create or replace function public.takes_list(mode text default 'hot', lim int default 30)
returns table (id bigint, body text, username text, avatar jsonb, agree int, disagree int, my_vote boolean, mine boolean, created_at timestamptz)
language sql stable security definer set search_path = '' as $$
  with v as (
    select t.id, t.body, p.username, p.avatar, t.created_at, t.user_id,
      (select count(*) from public.take_votes x where x.take_id = t.id and x.agree)::int as a,
      (select count(*) from public.take_votes x where x.take_id = t.id and not x.agree)::int as d,
      (select x.agree from public.take_votes x where x.take_id = t.id and x.user_id = auth.uid()) as mv
    from public.hot_takes t join public.profiles p on p.id = t.user_id
    where not t.hidden and not p.banned
      and t.created_at > now() - case when mode = 'new' then interval '60 days' else interval '14 days' end
  )
  select v.id, v.body, v.username, v.avatar, v.a, v.d, v.mv, coalesce(v.user_id = auth.uid(), false), v.created_at from v
  where mode <> 'spicy' or v.a + v.d >= 3
  order by
    case when mode = 'new' then extract(epoch from v.created_at) end desc nulls last,
    case when mode = 'spicy' then least(v.a, v.d)::numeric / greatest(v.a + v.d, 1) end desc nulls last,
    v.a + v.d desc, v.created_at desc
  limit least(greatest(lim, 1), 60);
$$;

-- reports and moderation for takes
alter table public.reports drop constraint if exists reports_kind_check;
alter table public.reports add constraint reports_kind_check check (kind in ('review', 'profile', 'take'));

create or replace function public.admin_reports()
returns table (id bigint, kind text, target text, reason text, created_at timestamptz, reporter text, target_user text, review_body text, review_score smallint, review_anime int, hidden boolean, banned boolean)
language sql stable security definer set search_path = '' as $$
  select rp.id, rp.kind, rp.target, rp.reason, rp.created_at, pr.username,
    coalesce(pu.username, ru.username, tu.username), coalesce(rv.body, tk.body), rv.score, rv.anime_id, coalesce(rv.hidden, tk.hidden), coalesce(pu.banned, ru.banned, tu.banned)
  from public.reports rp
  left join public.profiles pr on pr.id = rp.reporter
  left join public.reviews rv on rp.kind = 'review' and rv.id::text = rp.target
  left join public.profiles ru on ru.id = rv.user_id
  left join public.hot_takes tk on rp.kind = 'take' and tk.id::text = rp.target
  left join public.profiles tu on tu.id = tk.user_id
  left join public.profiles pu on rp.kind = 'profile' and pu.id::text = rp.target
  where public.is_admin() and rp.status = 'open'
  order by rp.created_at desc
  limit 100;
$$;

create or replace function public.admin_act(report_id bigint, action text) returns void
language plpgsql security definer set search_path = '' as $$
declare r public.reports;
begin
  if not public.is_admin() then raise exception 'Admins only.'; end if;
  select * into r from public.reports where id = report_id;
  if not found then return; end if;
  if action = 'hide_review' and r.kind = 'review' then
    update public.reviews set hidden = true where id::text = r.target;
  elsif action = 'hide_take' and r.kind = 'take' then
    update public.hot_takes set hidden = true where id::text = r.target;
  elsif action = 'ban_user' then
    update public.profiles set banned = true
      where id = case when r.kind = 'profile' then r.target::uuid
                      when r.kind = 'take' then (select t.user_id from public.hot_takes t where t.id::text = r.target)
                      else (select v.user_id from public.reviews v where v.id::text = r.target) end;
  end if;
  update public.reports set status = 'done' where id = report_id;
end $$;

revoke execute on function public.league_save(text, jsonb), public.dragon_snack(text), public.snack_stats(), public.take_post(text), public.take_vote(bigint, boolean), public.take_delete(bigint) from public, anon;
grant execute on function public.league_save(text, jsonb), public.dragon_snack(text), public.snack_stats(), public.take_post(text), public.take_vote(bigint, boolean), public.take_delete(bigint) to authenticated;
grant execute on function public.league_board(text, text), public.league_deadline(text), public.dragon_top(), public.takes_list(text, int) to anon, authenticated;
revoke execute on function public.admin_act(bigint, text), public.admin_reports() from public, anon;
grant execute on function public.admin_act(bigint, text), public.admin_reports() to authenticated;
