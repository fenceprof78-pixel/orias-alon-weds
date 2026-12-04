-- =====================================================================
-- SUPABASE SETUP: RSVP form + visitor tracking
-- 1. In Supabase, open your project, then SQL Editor, then New query.
-- 2. Paste ALL of this file and press Run. (Safe to run again.)
-- 3. Go to Project Settings > API and make sure the Project URL and the
--    public key are in js/content.js (section 13, rsvp).
-- To see replies:  Table Editor > rsvps
-- To see visitors: Table Editor > visits   (queries at the bottom)
-- =====================================================================

-- ---------------------- RSVP ----------------------
create table if not exists public.rsvps (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name       text    not null check (char_length(name) between 1 and 120),
  attending  boolean not null,
  guests     int     not null default 1 check (guests between 0 and 20),
  message    text    check (message is null or char_length(message) <= 500)
);
alter table public.rsvps enable row level security;
grant insert on public.rsvps to anon;
drop policy if exists "Anyone can send an RSVP" on public.rsvps;
create policy "Anyone can send an RSVP"
  on public.rsvps for insert to anon with check (true);

-- ---------------------- VISITS ----------------------
create table if not exists public.visits (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  event      text not null default 'view' check (event in ('view', 'open')),
  guest      text check (char_length(guest) <= 80),        -- name from the personal link
  visitor_id text check (char_length(visitor_id) <= 64),   -- random id of the phone/browser
  referrer   text check (char_length(referrer) <= 300),    -- where they came from (Messenger, etc.)
  device     text check (device in ('mobile', 'desktop')),
  user_agent text check (char_length(user_agent) <= 300),
  language   text check (char_length(language) <= 20),
  timezone   text check (char_length(timezone) <= 60),
  screen     text check (char_length(screen) <= 20)
);
alter table public.visits enable row level security;
grant insert on public.visits to anon;
drop policy if exists "Anyone can log a visit" on public.visits;
create policy "Anyone can log a visit"
  on public.visits for insert to anon with check (true);

-- Guests can only ADD rows. They cannot read, change or delete anything.
-- Only you, signed in to the Supabase dashboard, can see the lists.

-- =====================================================================
-- QUERIES TO SEE WHO VISITED (copy one into the SQL Editor and Run)
-- =====================================================================

-- 1) Guests with a personal link: who opened it, how many times, last time (Philippine time)
-- select guest,
--        count(*) filter (where event = 'view') as views,
--        count(*) filter (where event = 'open') as opened,
--        max(created_at at time zone 'Asia/Manila') as last_seen
-- from public.visits
-- where guest is not null
-- group by guest
-- order by last_seen desc;

-- 2) Guests who opened the invitation but have NOT replied yet
-- select distinct v.guest
-- from public.visits v
-- where v.guest is not null
--   and not exists (select 1 from public.rsvps r where lower(r.name) = lower(v.guest))
-- order by v.guest;

-- 3) Totals: unique devices, total views, opened
-- select count(distinct visitor_id) as unique_visitors,
--        count(*) filter (where event = 'view') as total_views,
--        count(*) filter (where event = 'open') as total_opened
-- from public.visits;

-- 4) Newest 50 visits
-- select created_at at time zone 'Asia/Manila' as time_ph, guest, event, device, referrer
-- from public.visits order by created_at desc limit 50;
