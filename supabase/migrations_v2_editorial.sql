-- ============================================================================
-- LEARN BY PNX Migration v2: 8-Stage Editorial Workflow & Tool Library
-- Run after supabase/schema.sql and supabase/seed_expansion.sql
-- ============================================================================

alter type content_status add value if not exists 'outline_ready';
alter type content_status add value if not exists 'drafting';
alter type content_status add value if not exists 'content_completed';
alter type content_status add value if not exists 'technical_review';
alter type content_status add value if not exists 'educational_review';
alter type content_status add value if not exists 'practice_validated';
alter type content_status add value if not exists 'needs_updating';

alter table public.lessons
  add column if not exists word_count int not null default 0,
  add column if not exists is_full_textbook_chapter boolean not null default false,
  add column if not exists references_json jsonb not null default '[]'::jsonb;

create table if not exists public.tools_catalog (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null,
  tagline text not null,
  skill_slug text not null,
  official_docs_url text not null,
  verified_on date not null,
  status content_status not null default 'outline_ready',
  created_at timestamptz not null default now()
);

alter table public.tools_catalog enable row level security;
create policy "Tools catalog publicly readable" on public.tools_catalog for select using (true);
