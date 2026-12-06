-- Kinetics — Supabase schema
-- Project ref: wbrarvbyvgblqluveujs (ap-southeast-2)
-- Run via: supabase_api.py sql <ref> docs/supabase-schema.sql
--
-- Data model (founder brief, 2026-12-05):
--   * Chapter 5 gate form (name / school / mobile) -> `students` leads.
--   * Accounts are created only at payment time -> `profiles` (+ `payments`);
--     a profile is a member only once its payment is approved
--     (is_member / access_until are set server-side at approval).
--   * Reading progress, saved links and test results are device-keyed until
--     accounts land, then attach to a profile via profile_id.
--   * `public_stats` is the ONLY thing the anonymous site may read:
--     aggregate counts, never personal data.
--
-- RLS posture: RLS is ON for every table. The anon role may only
--   (a) INSERT a gate-form lead into `students`,
--   (b) INSERT/UPDATE/SELECT device-keyed rows in `chapter_progress`
--       (non-sensitive percentages; SELECT is required by Postgres for the
--       upsert's conflict handling, and the policy exposes only
--       device-keyed rows — never profile-linked ones),
--   (c) SELECT the `public_stats` aggregate view.
-- Everything else is denied for anon; administration happens through the
-- Management API / service role, never from the browser.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- students — Chapter 5 gate-form leads
-- ---------------------------------------------------------------------
create table if not exists public.students (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  school     text not null,
  mobile     text not null,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- profiles — accounts (created at payment time; auth wiring comes later)
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id           uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique,               -- Supabase Auth user id, set when auth lands
  name         text,
  school       text,
  mobile       text,
  email        text,
  telegram     text,
  is_member    boolean not null default false,
  access_until timestamptz,
  group_code   text,                      -- group-buy cohort (5 people / one code)
  created_at   timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- chapter_progress — per-device (later per-profile) chapter completion %
-- ---------------------------------------------------------------------
create table if not exists public.chapter_progress (
  id         uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles (id) on delete cascade,
  device_key text,
  chapter    text not null,
  percent    int not null default 0 check (percent between 0 and 100),
  updated_at timestamptz not null default now(),
  constraint chapter_progress_profile_chapter_key unique (profile_id, chapter),
  constraint chapter_progress_device_chapter_key unique (device_key, chapter),
  constraint chapter_progress_owner_present check (profile_id is not null or device_key is not null)
);

-- ---------------------------------------------------------------------
-- saved_links — the student's own bookmark box (save-links feature)
-- ---------------------------------------------------------------------
create table if not exists public.saved_links (
  id         uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles (id) on delete cascade,
  device_key text,
  url        text not null,
  label      text,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- test_results — chapter-test outcomes
-- ---------------------------------------------------------------------
create table if not exists public.test_results (
  id         uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles (id) on delete cascade,
  device_key text,
  chapter    text not null,
  score      int not null,
  total      int not null,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- payments — membership payments; access starts only on approval
-- ---------------------------------------------------------------------
create table if not exists public.payments (
  id          uuid primary key default gen_random_uuid(),
  profile_id  uuid references public.profiles (id) on delete set null,
  name        text,
  mobile      text,
  amount      int not null,               -- taka
  method      text,                       -- bkash / nagad / upay / shurjopay / ...
  status      text not null default 'pending',  -- pending / approved / rejected
  access_from timestamptz,
  access_until timestamptz,
  created_at  timestamptz not null default now(),
  approved_at timestamptz
);

-- ---------------------------------------------------------------------
-- public_stats — aggregate counts only; the one anon-readable object
-- ---------------------------------------------------------------------
create or replace view public.public_stats as
select
  (select count(*) from public.students)                                  as students_count,
  (select count(*) from public.profiles where is_member)                  as members_count,
  (select count(*) from public.chapter_progress where percent >= 100)    as chapters_completed_count;

-- ---------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------
alter table public.students         enable row level security;
alter table public.profiles         enable row level security;
alter table public.chapter_progress enable row level security;
alter table public.saved_links      enable row level security;
alter table public.test_results     enable row level security;
alter table public.payments         enable row level security;

-- Grants: start from nothing for anon, then add back only what is needed.
revoke all on public.students         from anon, authenticated;
revoke all on public.profiles         from anon, authenticated;
revoke all on public.chapter_progress from anon, authenticated;
revoke all on public.saved_links      from anon, authenticated;
revoke all on public.test_results     from anon, authenticated;
revoke all on public.payments         from anon, authenticated;
revoke all on public.public_stats     from anon, authenticated;

grant insert on public.students to anon;
-- SELECT on chapter_progress is required by Postgres for the upsert's
-- conflict handling; the SELECT policy below limits visible rows to
-- device-keyed progress (percentages + random device uuids — no personal
-- data; names/mobiles never touch this table).
grant insert, update, select on public.chapter_progress to anon;
grant select on public.public_stats to anon;

-- Policies (idempotent: drop first, then create).
drop policy if exists "anon can add a gate-form lead" on public.students;
create policy "anon can add a gate-form lead"
  on public.students for insert to anon
  with check (true);

drop policy if exists "anon can add device progress" on public.chapter_progress;
create policy "anon can add device progress"
  on public.chapter_progress for insert to anon
  with check (profile_id is null and device_key is not null);

drop policy if exists "anon can update device progress" on public.chapter_progress;
create policy "anon can update device progress"
  on public.chapter_progress for update to anon
  using (profile_id is null and device_key is not null)
  with check (profile_id is null and device_key is not null);

drop policy if exists "anon can read device progress" on public.chapter_progress;
create policy "anon can read device progress"
  on public.chapter_progress for select to anon
  using (profile_id is null and device_key is not null);

-- No policies on profiles / saved_links / test_results / payments:
-- with RLS enabled that denies anon and authenticated entirely.
-- public_stats is a view (owner-rights), readable via the SELECT grant above.
