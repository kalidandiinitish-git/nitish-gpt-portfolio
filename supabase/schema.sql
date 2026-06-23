-- =============================================================
-- Nitish GPT Portfolio — PostgreSQL / Supabase schema
-- Run in the Supabase SQL editor or via `psql`.
-- =============================================================

create extension if not exists "uuid-ossp";

-- ---------- Users (optional auth-linked profile) ----------
create table if not exists users (
  id uuid primary key default uuid_generate_v4(),
  email text unique not null,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

-- ---------- Chat messages (AI assistant transcripts) ----------
create table if not exists messages (
  id uuid primary key default uuid_generate_v4(),
  session_id uuid not null,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  sources jsonb default '[]'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists messages_session_idx on messages (session_id, created_at);

-- ---------- Projects ----------
create table if not exists projects (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null,
  tagline text,
  problem text,
  solution text,
  architecture text,
  features text[] default '{}',
  tech_stack text[] default '{}',
  metrics jsonb default '[]'::jsonb,
  github_url text,
  demo_url text,
  sort_order int default 0,
  created_at timestamptz not null default now()
);

-- ---------- Certifications ----------
create table if not exists certifications (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  issuer text not null,
  issued_on date,
  credential_url text
);

-- ---------- Skills ----------
create table if not exists skills (
  id uuid primary key default uuid_generate_v4(),
  category text not null,
  name text not null,
  level int check (level between 0 and 100)
);

-- ---------- Experience ----------
create table if not exists experience (
  id uuid primary key default uuid_generate_v4(),
  company text not null,
  role text not null,
  period text,
  description text,
  responsibilities text[] default '{}',
  sort_order int default 0
);

-- ---------- Contact messages (from the contact form) ----------
create table if not exists contact_messages (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- ---------- Analytics events (lightweight server-side events) ----------
create table if not exists analytics (
  id uuid primary key default uuid_generate_v4(),
  event text not null,
  path text,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- =============================================================
-- Row Level Security
-- =============================================================
alter table contact_messages enable row level security;
alter table messages enable row level security;

-- Allow anonymous inserts to the contact form, but no reads.
create policy "anon can insert contact" on contact_messages
  for insert to anon with check (true);

-- Allow anonymous inserts of chat transcripts.
create policy "anon can insert messages" on messages
  for insert to anon with check (true);

-- The service role key (used server-side) bypasses RLS automatically.
