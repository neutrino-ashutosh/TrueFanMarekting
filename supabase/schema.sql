-- Run once in Supabase: SQL Editor > New query > paste > Run

create table if not exists public.leads (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 2 and 100),
  company     text not null check (char_length(company) between 2 and 150),
  mobile      text not null check (mobile ~ '^\+91[6-9][0-9]{9}$'),
  email       text check (email is null or char_length(email) <= 200),
  revenue     text check (revenue is null or char_length(revenue) <= 30),
  consent     boolean not null check (consent = true),
  source_page text check (source_page is null or char_length(source_page) <= 300),
  status      text not null default 'new'
);

-- Fully locked table: row level security on and NO policies.
-- Only the server (service role key, used by /api/lead) can write or read it.
alter table public.leads enable row level security;

-- If you ran the older browser-based setup, remove its public insert rule:
drop policy if exists "website can submit leads" on public.leads;
revoke all on public.leads from anon;
