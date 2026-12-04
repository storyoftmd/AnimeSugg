-- AnimeScout: card swaps between friends.
-- Paste all of this into Supabase → SQL Editor → Run. It's safe to run more than once.
-- How a swap works: you offer one of your spare cards for one of your friend's spares.
-- Your card is held while you wait. If they accept, you each get the other's card; if they decline, yours comes back.

create table if not exists public.card_trades (
  id bigint generated always as identity primary key,
  from_user uuid not null references auth.users on delete cascade,
  to_user uuid not null references auth.users on delete cascade,
  give jsonb not null check (length(give::text) < 700),
  want_id int not null,
  want jsonb check (want is null or length(want::text) < 700),
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined')),
  created_at timestamptz not null default now()
);
create index if not exists card_trades_to on public.card_trades (to_user, status);
create index if not exists card_trades_from on public.card_trades (from_user, status);
alter table public.card_trades enable row level security;
revoke all on public.card_trades from anon, authenticated;

create or replace function public.trade_offer(to_name text, give jsonb, want_id int) returns void
language plpgsql security definer set search_path = '' as $$
declare t uuid;
begin
  if auth.uid() is null then raise exception 'Please sign in first.'; end if;
  select x.id into t from public.profiles x where lower(x.username) = lower(to_name);
  if t is null then raise exception 'No one by that name.'; end if;
  if not public.is_friend(auth.uid(), t) then raise exception 'You can only swap with friends.'; end if;
  if (select count(*) from public.card_trades c where c.from_user = auth.uid() and c.status = 'pending') >= 10
    then raise exception 'You already have 10 swaps waiting. Wait for some answers first.'; end if;
  insert into public.card_trades (from_user, to_user, give, want_id) values (auth.uid(), t, give, want_id);
end $$;

-- swaps waiting on you, and your own offers that are still waiting
create or replace function public.trade_inbox()
returns table (id bigint, incoming boolean, other text, give jsonb, want_id int, created_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select c.id, c.to_user = auth.uid(), p.username, c.give, c.want_id, c.created_at
  from public.card_trades c join public.profiles p on p.id = case when c.to_user = auth.uid() then c.from_user else c.to_user end
  where c.status = 'pending' and (c.to_user = auth.uid() or c.from_user = auth.uid())
  order by c.created_at desc limit 40;
$$;

create or replace function public.trade_answer(tid bigint, ok boolean, mine jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r public.card_trades;
begin
  select * into r from public.card_trades c where c.id = tid and c.to_user = auth.uid() and c.status = 'pending' for update;
  if r.id is null then raise exception 'That swap is no longer waiting.'; end if;
  if ok then
    if mine is null or length(mine::text) >= 700 then raise exception 'Missing card.'; end if;
    update public.card_trades set status = 'accepted', want = mine where id = tid;
    return r.give;
  end if;
  update public.card_trades set status = 'declined' where id = tid;
  return null;
end $$;

-- pick up the results of your own offers: the card you got, or your card back
create or replace function public.trade_collect() returns table (other text, accepted boolean, card jsonb)
language sql security definer set search_path = '' as $$
  with d as (delete from public.card_trades c where c.from_user = auth.uid() and c.status in ('accepted', 'declined') returning c.to_user, c.status, c.give, c.want)
  select p.username, d.status = 'accepted', case when d.status = 'accepted' then d.want else d.give end
  from d left join public.profiles p on p.id = d.to_user;
$$;

-- take back an offer that hasn't been answered
create or replace function public.trade_cancel(tid bigint) returns jsonb
language sql security definer set search_path = '' as $$
  delete from public.card_trades c where c.id = tid and c.from_user = auth.uid() and c.status = 'pending' returning c.give;
$$;

revoke execute on function public.trade_offer(text, jsonb, int), public.trade_inbox(), public.trade_answer(bigint, boolean, jsonb), public.trade_collect(), public.trade_cancel(bigint) from public, anon;
grant execute on function public.trade_offer(text, jsonb, int), public.trade_inbox(), public.trade_answer(bigint, boolean, jsonb), public.trade_collect(), public.trade_cancel(bigint) to authenticated;
