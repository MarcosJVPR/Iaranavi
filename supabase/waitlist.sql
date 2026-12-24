-- Waitlist table. Run once in the Supabase SQL editor.
-- The site writes through its own server route with the secret key; the browser never talks to Supabase.
-- Row level security is on with no policies, so the public (anon/authenticated) keys can neither read nor write it.

create table if not exists public.waitlist (
  id            bigint generated always as identity primary key,
  email         text        not null unique check (email = lower(email) and char_length(email) between 3 and 254),
  locale        text        not null check (locale in ('es', 'en')),
  consent_text  text        not null,
  consent_at    timestamptz not null default now(),
  status        text        not null default 'pending' check (status in ('pending', 'confirmed', 'unsubscribed')),
  confirm_token uuid        not null default gen_random_uuid() unique,
  confirmed_at  timestamptz,
  created_at    timestamptz not null default now()
);

alter table public.waitlist enable row level security;
revoke all on table public.waitlist from anon, authenticated;
