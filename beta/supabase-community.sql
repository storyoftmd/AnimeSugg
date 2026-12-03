-- AnimeScout: ratings & reviews, friends activity feed, reactions, reports and moderation.
-- Run once in Supabase → SQL Editor → + → New snippet → paste → Run. Safe to run again.

alter table public.profiles add column if not exists banned boolean not null default false;
alter table public.profiles add column if not exists share_activity boolean not null default true;

-- ---------- word filters (the site checks these too, so people get a friendly message first) ----------
create or replace function public.has_slur(t text) returns boolean
language sql immutable set search_path = '' as $$
  select regexp_replace(lower(coalesce(t, '')), '[^a-z]', '', 'g') ~ '(nigg|faggot|fagot|kike|retard|tranny|wetback)';
$$;
create or replace function public.bad_username(t text) returns boolean
language sql immutable set search_path = '' as $$
  select public.has_slur(t) or regexp_replace(lower(coalesce(t, '')), '[^a-z]', '', 'g')
    ~ '(fuck|shit|cunt|bitch|whore|slut|porn|rape|nazi|hitler|penis|vagina|pussy|asshole|cock|dick|sex)';
$$;
create or replace function public.check_username() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.username is not null and public.bad_username(new.username) then
    raise exception 'That username isn''t allowed.' using errcode = '23514';
  end if;
  return new;
end $$;
drop trigger if exists profiles_username_check on public.profiles;
create trigger profiles_username_check before insert or update of username on public.profiles
  for each row execute function public.check_username();

-- ---------- ratings & reviews ----------
create table if not exists public.reviews (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  anime_id int not null check (anime_id > 0),
  score smallint not null check (score between 1 and 10),
  body text check (body is null or char_length(body) <= 1500),
  spoiler boolean not null default false,
  hidden boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, anime_id)
);
create index if not exists reviews_anime on public.reviews (anime_id, updated_at desc);
alter table public.reviews enable row level security;
grant select, delete on public.reviews to authenticated;
grant insert (anime_id, score, body, spoiler), update (anime_id, score, body, spoiler) on public.reviews to authenticated;
drop policy if exists "read own reviews" on public.reviews;
drop policy if exists "add own reviews" on public.reviews;
drop policy if exists "edit own reviews" on public.reviews;
drop policy if exists "delete own reviews" on public.reviews;
create policy "read own reviews" on public.reviews for select to authenticated using (user_id = (select auth.uid()));
create policy "add own reviews" on public.reviews for insert to authenticated with check (user_id = (select auth.uid()));
create policy "edit own reviews" on public.reviews for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "delete own reviews" on public.reviews for delete to authenticated using (user_id = (select auth.uid()));
create or replace function public.check_review() returns trigger
language plpgsql set search_path = '' as $$
begin
  if public.has_slur(new.body) then raise exception 'Please remove offensive words from your review.' using errcode = '23514'; end if;
  new.updated_at = now();
  return new;
end $$;
drop trigger if exists reviews_check on public.reviews;
create trigger reviews_check before insert or update on public.reviews for each row execute function public.check_review();

-- ---------- friends activity ----------
create table if not exists public.activity (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  kind text not null check (kind in ('finished', 'started', 'rated', 'reviewed', 'streak')),
  anime_id int,
  title text check (title is null or char_length(title) <= 200),
  cover text check (cover is null or char_length(cover) <= 400),
  extra jsonb check (extra is null or pg_column_size(extra) < 2000),
  created_at timestamptz not null default now()
);
create index if not exists activity_user on public.activity (user_id, id desc);
alter table public.activity enable row level security;
grant select, delete on public.activity to authenticated;
grant insert (kind, anime_id, title, cover, extra) on public.activity to authenticated;
drop policy if exists "see own and friends activity" on public.activity;
drop policy if exists "post own activity" on public.activity;
drop policy if exists "delete own activity" on public.activity;
create policy "see own and friends activity" on public.activity for select to authenticated using (
  user_id = (select auth.uid()) or exists (select 1 from public.friendships f where f.status = 'accepted'
    and ((f.requester = (select auth.uid()) and f.addressee = activity.user_id) or (f.addressee = (select auth.uid()) and f.requester = activity.user_id))));
create policy "post own activity" on public.activity for insert to authenticated with check (user_id = (select auth.uid()));
create policy "delete own activity" on public.activity for delete to authenticated using (user_id = (select auth.uid()));
create or replace function public.activity_limit() returns trigger
language plpgsql set search_path = '' as $$
begin
  if (select count(*) from public.activity a where a.user_id = new.user_id and a.created_at > now() - interval '1 hour') >= 60 then
    raise exception 'Too many updates, slow down a little.' using errcode = 'P0001';
  end if;
  return new;
end $$;
drop trigger if exists activity_limit on public.activity;
create trigger activity_limit before insert on public.activity for each row execute function public.activity_limit();

create table if not exists public.reactions (
  activity_id bigint not null references public.activity on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  emoji text not null check (emoji in ('fire', 'like', 'laugh', 'heart')),
  created_at timestamptz not null default now(),
  primary key (activity_id, user_id, emoji)
);
alter table public.reactions enable row level security;
grant select, delete on public.reactions to authenticated;
grant insert (activity_id, emoji) on public.reactions to authenticated;
drop policy if exists "see reactions" on public.reactions;
drop policy if exists "react" on public.reactions;
drop policy if exists "unreact" on public.reactions;
create policy "see reactions" on public.reactions for select to authenticated using (exists (select 1 from public.activity a where a.id = activity_id));
create policy "react" on public.reactions for insert to authenticated with check (user_id = (select auth.uid()) and exists (select 1 from public.activity a where a.id = activity_id));
create policy "unreact" on public.reactions for delete to authenticated using (user_id = (select auth.uid()));

-- ---------- reports + admins ----------
create table if not exists public.reports (
  id bigint generated always as identity primary key,
  reporter uuid not null default auth.uid() references auth.users on delete cascade,
  kind text not null check (kind in ('review', 'profile')),
  target text not null check (char_length(target) <= 100),
  reason text not null check (char_length(reason) <= 300),
  status text not null default 'open' check (status in ('open', 'done')),
  created_at timestamptz not null default now(),
  unique (reporter, kind, target)
);
alter table public.reports enable row level security;
grant insert (kind, target, reason) on public.reports to authenticated;
drop policy if exists "send reports" on public.reports;
create policy "send reports" on public.reports for insert to authenticated with check (reporter = (select auth.uid()));

create table if not exists public.admins (user_id uuid primary key references auth.users on delete cascade);
alter table public.admins enable row level security;   -- no policies: only the functions below read it

-- ---------- functions the site calls ----------
create or replace function public.anime_score(aid int) returns table (avg numeric, n int)
language sql stable security definer set search_path = '' as $$
  select round(avg(r.score)::numeric, 1), count(*)::int
  from public.reviews r join public.profiles p on p.id = r.user_id
  where r.anime_id = aid and not r.hidden and not p.banned;
$$;

create or replace function public.anime_reviews(aid int, lim int default 30)
returns table (id bigint, username text, avatar jsonb, score smallint, body text, spoiler boolean, created_at timestamptz, updated_at timestamptz, mine boolean, friend boolean)
language sql stable security definer set search_path = '' as $$
  select r.id, p.username, p.avatar, r.score, r.body, r.spoiler, r.created_at, r.updated_at,
    coalesce(r.user_id = auth.uid(), false) as mine,
    coalesce(public.is_friend(r.user_id, auth.uid()), false) as friend
  from public.reviews r join public.profiles p on p.id = r.user_id
  where r.anime_id = aid and (r.user_id = auth.uid() or (not r.hidden and not p.banned)) and p.username is not null
  order by 9 desc, 10 desc, (coalesce(r.body, '') <> '') desc, r.updated_at desc
  limit least(greatest(lim, 1), 100);
$$;

create or replace function public.friend_feed(lim int default 30, before bigint default null)
returns table (id bigint, username text, avatar jsonb, kind text, anime_id int, title text, cover text, extra jsonb, created_at timestamptz, counts jsonb, mine text[], own boolean)
language sql stable security definer set search_path = '' as $$
  select a.id, p.username, p.avatar, a.kind, a.anime_id, a.title, a.cover, a.extra, a.created_at,
    coalesce((select jsonb_object_agg(x.emoji, x.n) from (select r.emoji, count(*) as n from public.reactions r where r.activity_id = a.id group by r.emoji) x), '{}'::jsonb),
    coalesce((select array_agg(r.emoji) from public.reactions r where r.activity_id = a.id and r.user_id = auth.uid()), '{}'::text[]),
    a.user_id = auth.uid()
  from public.activity a join public.profiles p on p.id = a.user_id
  where auth.uid() is not null and not p.banned
    and (a.user_id = auth.uid() or public.is_friend(a.user_id, auth.uid()))
    and (before is null or a.id < before)
  order by a.id desc
  limit least(greatest(lim, 1), 50);
$$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

create or replace function public.admin_reports()
returns table (id bigint, kind text, target text, reason text, created_at timestamptz, reporter text, target_user text, review_body text, review_score smallint, review_anime int, hidden boolean, banned boolean)
language sql stable security definer set search_path = '' as $$
  select rp.id, rp.kind, rp.target, rp.reason, rp.created_at, pr.username,
    coalesce(pu.username, ru.username), rv.body, rv.score, rv.anime_id, rv.hidden, coalesce(pu.banned, ru.banned)
  from public.reports rp
  left join public.profiles pr on pr.id = rp.reporter
  left join public.reviews rv on rp.kind = 'review' and rv.id::text = rp.target
  left join public.profiles ru on ru.id = rv.user_id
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
  elsif action = 'ban_user' then
    update public.profiles set banned = true
      where id = case when r.kind = 'profile' then r.target::uuid else (select v.user_id from public.reviews v where v.id::text = r.target) end;
  end if;
  update public.reports set status = 'done' where id = report_id;
end $$;

-- banned people disappear from profiles, lookups and leaderboards
create or replace function public.find_user(name text) returns table (id uuid, username text, avatar jsonb)
language sql stable security definer set search_path = '' as $$
  select p.id, p.username, p.avatar from public.profiles p where lower(p.username) = lower(name) and not p.banned limit 1;
$$;
create or replace function public.get_profile(name text)
returns table (id uuid, username text, avatar jsonb, is_public boolean, relation text, public_data jsonb, stats jsonb)
language sql stable security definer set search_path = '' as $$
  select p.id, p.username, p.avatar, p.is_public,
    case when p.id = auth.uid() then 'self'
         when public.is_friend(p.id, auth.uid()) then 'friend'
         when exists (select 1 from public.friendships f where f.requester = auth.uid() and f.addressee = p.id) then 'requested'
         when exists (select 1 from public.friendships f where f.requester = p.id and f.addressee = auth.uid()) then 'incoming'
         else 'none' end,
    case when p.id = auth.uid() or p.is_public or public.is_friend(p.id, auth.uid()) then p.public_data end,
    case when p.id = auth.uid() or p.is_public or public.is_friend(p.id, auth.uid()) then p.stats end
  from public.profiles p where lower(p.username) = lower(name) and (not p.banned or p.id = auth.uid()) limit 1;
$$;
create or replace function public.leaderboard(kind text, scope text default 'all')
returns table (username text, avatar jsonb, is_public boolean, streak int, best int, wins int, me boolean)
language sql stable security definer set search_path = '' as $$
  select * from (
    select p.username, p.avatar, p.is_public,
      case when public.jint(p.stats -> kind -> 'lastWin') >= floor(extract(epoch from now()) / 86400)::int - 2
           then public.jint(p.stats -> kind -> 'streak') else 0 end as streak,
      public.jint(p.stats -> kind -> 'max') as best,
      public.jint(p.stats -> kind -> 'wins') as wins,
      coalesce(p.id = auth.uid(), false) as me
    from public.profiles p
    where p.username is not null and p.stats ? kind and not p.banned
      and case when scope = 'friends' then (p.id = auth.uid() or public.is_friend(p.id, auth.uid())) else p.on_board end
  ) t
  where t.wins > 0 or t.me
  order by t.streak desc, t.best desc, t.wins desc
  limit 50;
$$;

revoke execute on function public.friend_feed(int, bigint) from public, anon;
revoke execute on function public.is_admin() from public, anon;
revoke execute on function public.admin_reports() from public, anon;
revoke execute on function public.admin_act(bigint, text) from public, anon;
revoke execute on function public.find_user(text) from public, anon;
grant execute on function public.anime_score(int), public.anime_reviews(int, int) to anon, authenticated;
grant execute on function public.friend_feed(int, bigint), public.is_admin(), public.admin_reports(), public.admin_act(bigint, text), public.find_user(text) to authenticated;
grant execute on function public.get_profile(text), public.leaderboard(text, text) to anon, authenticated;
