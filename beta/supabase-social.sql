-- AnimeScout: public profiles, friends and leaderboards.
-- Run once in Supabase → SQL Editor → + → New snippet → paste → Run. Safe to run again.

-- 1) extra profile fields
alter table public.profiles add column if not exists is_public boolean not null default false;
alter table public.profiles add column if not exists on_board boolean not null default true;
alter table public.profiles add column if not exists public_data jsonb;
alter table public.profiles add column if not exists stats jsonb;
alter table public.profiles drop constraint if exists profiles_public_data_size;
alter table public.profiles add constraint profiles_public_data_size check (public_data is null or pg_column_size(public_data) < 300000);
alter table public.profiles drop constraint if exists profiles_stats_size;
alter table public.profiles add constraint profiles_stats_size check (stats is null or pg_column_size(stats) < 4000);

-- 2) friends
create table if not exists public.friendships (
  requester uuid not null references auth.users on delete cascade,
  addressee uuid not null references auth.users on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  primary key (requester, addressee),
  check (requester <> addressee)
);
create unique index if not exists friendships_pair on public.friendships (least(requester, addressee), greatest(requester, addressee));
alter table public.friendships enable row level security;
grant select, insert, update, delete on public.friendships to authenticated;
drop policy if exists "see own friendships" on public.friendships;
drop policy if exists "send requests" on public.friendships;
drop policy if exists "accept requests" on public.friendships;
drop policy if exists "remove friendships" on public.friendships;
create policy "see own friendships" on public.friendships for select to authenticated using ((select auth.uid()) in (requester, addressee));
create policy "send requests" on public.friendships for insert to authenticated with check (requester = (select auth.uid()) and status = 'pending');
create policy "accept requests" on public.friendships for update to authenticated using (addressee = (select auth.uid())) with check (addressee = (select auth.uid()) and status = 'accepted');
create policy "remove friendships" on public.friendships for delete to authenticated using ((select auth.uid()) in (requester, addressee));

-- 3) helper functions (they run with extra rights but only ever return what's allowed)
create or replace function public.is_friend(a uuid, b uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.friendships f where f.status = 'accepted'
    and ((f.requester = a and f.addressee = b) or (f.requester = b and f.addressee = a)));
$$;

-- whole number from a stats value, 0 if it's missing or not a number
create or replace function public.jint(j jsonb) returns int
language sql immutable set search_path = '' as $$
  select case when jsonb_typeof(j) = 'number' then least(greatest((j #>> '{}')::numeric, 0), 100000)::int else 0 end;
$$;

-- look someone up by username (to add them as a friend)
create or replace function public.find_user(name text) returns table (id uuid, username text, avatar jsonb)
language sql stable security definer set search_path = '' as $$
  select p.id, p.username, p.avatar from public.profiles p where lower(p.username) = lower(name) limit 1;
$$;

-- usernames + pictures for a list of people (friends list, requests)
create or replace function public.user_cards(ids uuid[]) returns table (id uuid, username text, avatar jsonb, is_public boolean)
language sql stable security definer set search_path = '' as $$
  select p.id, p.username, p.avatar, p.is_public from public.profiles p where p.id = any(ids) limit 300;
$$;

-- a profile page: the details only come back if it's yours, it's public, or you're friends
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
  from public.profiles p where lower(p.username) = lower(name) limit 1;
$$;

-- daily game leaderboards: kind = 'anime' or 'character', scope = 'all' or 'friends'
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
    where p.username is not null and p.stats ? kind
      and case when scope = 'friends' then (p.id = auth.uid() or public.is_friend(p.id, auth.uid())) else p.on_board end
  ) t
  where t.wins > 0 or t.me
  order by t.streak desc, t.best desc, t.wins desc
  limit 50;
$$;

revoke execute on function public.is_friend(uuid, uuid) from public, anon, authenticated;
revoke execute on function public.find_user(text) from public, anon;
revoke execute on function public.user_cards(uuid[]) from public, anon;
grant execute on function public.find_user(text) to authenticated;
grant execute on function public.user_cards(uuid[]) to authenticated;
grant execute on function public.get_profile(text) to anon, authenticated;
grant execute on function public.leaderboard(text, text) to anon, authenticated;
