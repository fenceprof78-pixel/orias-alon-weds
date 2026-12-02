-- =====================================================================
-- SUPABASE SETUP FOR THE RSVP FORM
-- 1. In Supabase, open your project, then SQL Editor, then New query.
-- 2. Paste ALL of this file and press Run.
-- 3. Go to Project Settings > API. Copy the Project URL and the
--    "anon public" key into js/content.js (section 13, rsvp).
-- To see your replies: Table Editor > rsvps.
-- =====================================================================

create table if not exists public.rsvps (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name       text    not null check (char_length(name) between 1 and 120),
  attending  boolean not null,
  guests     int     not null default 1 check (guests between 0 and 20),
  message    text    check (message is null or char_length(message) <= 500)
);

-- Turn on Row Level Security so the public key can only do what we allow below.
alter table public.rsvps enable row level security;

-- Guests (anonymous visitors) may ADD an RSVP...
drop policy if exists "Anyone can send an RSVP" on public.rsvps;
create policy "Anyone can send an RSVP"
  on public.rsvps for insert
  to anon
  with check (true);

-- ...but they cannot read, edit or delete anyone's reply.
-- Only you, signed in to the Supabase dashboard, can see the list.
