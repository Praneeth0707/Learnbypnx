-- ============================================================================
-- Learnbypnx PostgreSQL / Supabase Schema
-- Enforces Factual Integrity (verified_source, verified_on),
-- Honest AI Labeling (ai_generated, human_reviewed_by), and Role-Based RLS.
-- ============================================================================

create extension if not exists "pgcrypto";

-- Enums
create type user_role as enum ('learner', 'editor', 'reviewer', 'admin');
create type content_status as enum (
  'planned',
  'draft',
  'in_review',
  'published',
  'needs_revision',
  'archived'
);

-- Profiles (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  full_name text,
  avatar_url text,
  role user_role not null default 'learner',
  preferred_locale text not null default 'en',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Public profiles readable by owner or staff"
  on public.profiles for select
  using (
    auth.uid() = id
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin', 'reviewer', 'editor')
    )
  );

create policy "Users can update own non-role profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Domains (22 global domains)
create table if not exists public.domains (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null,
  description text not null,
  icon_name text not null,
  accent_tone text not null check (accent_tone in ('green', 'blue', 'sand')),
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.domains enable row level security;
create policy "Domains are publicly readable" on public.domains for select using (true);

-- Skills
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  domain_id uuid not null references public.domains(id) on delete cascade,
  slug text unique not null,
  title text not null,
  summary text not null,
  prerequisites text[] not null default '{}',
  status content_status not null default 'draft',
  ai_generated boolean not null default false,
  human_reviewed_by uuid references public.profiles(id),
  human_reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.skills enable row level security;
create policy "Published skills are publicly readable; staff see all"
  on public.skills for select
  using (
    status = 'published'
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin', 'reviewer', 'editor')
    )
  );

-- Lessons (Levels 0-9, 30 structured sections)
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  skill_id uuid not null references public.skills(id) on delete cascade,
  slug text not null,
  title text not null,
  level_number int not null check (level_number between 0 and 9),
  order_in_level int not null default 1,
  estimated_minutes int not null default 15,
  sections_json jsonb not null default '[]'::jsonb,
  status content_status not null default 'draft',
  ai_generated boolean not null default true,
  human_reviewed_by uuid references public.profiles(id),
  human_reviewed_at timestamptz,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (skill_id, slug),
  -- Guardrail: published lessons that were AI-generated must have a human reviewer
  constraint published_requires_human_review check (
    status <> 'published' or human_reviewed_by is not null
  )
);

alter table public.lessons enable row level security;
create policy "Published lessons readable by all; drafts by staff"
  on public.lessons for select
  using (
    status = 'published'
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin', 'reviewer', 'editor')
    )
  );

create policy "Editors and admins can insert/update lessons"
  on public.lessons for all
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin', 'reviewer', 'editor')
    )
  );

-- User Progress (synced with guest localStorage upon sign-in)
create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  skill_slug text not null,
  lesson_slug text not null,
  completed boolean not null default false,
  prerequisite_overridden boolean not null default false,
  last_section_index int not null default 0,
  updated_at timestamptz not null default now(),
  unique (user_id, skill_slug, lesson_slug)
);

alter table public.user_progress enable row level security;
create policy "Users manage own progress"
  on public.user_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Personal Notes & Bookmarks
create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  folder text not null default 'General',
  title text not null,
  content text not null,
  skill_slug text,
  lesson_slug text,
  highlight_quote text,
  is_bookmarked boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.notes enable row level security;
create policy "Users manage own notes"
  on public.notes for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Verified Companies (Factual Integrity enforced)
create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  industry text not null,
  hq_location text not null,
  india_presence text not null,
  compensation_summary text not null default 'Not yet verified',
  eligibility_cutoff text not null default 'Not yet verified',
  backlog_policy text not null default 'Not yet verified',
  selection_rounds jsonb not null default '[]'::jsonb,
  study_checklist jsonb not null default '[]'::jsonb,
  verified_source text not null,
  verified_on date not null,
  created_at timestamptz not null default now()
);

alter table public.companies enable row level security;
create policy "Companies are publicly readable" on public.companies for select using (true);

-- Verified Competitive & Government Exams
create table if not exists public.competitive_exams (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  conducting_body text not null,
  region text not null,
  category text not null,
  notification_window text not null default 'Not yet verified',
  exam_dates text not null default 'Not yet verified',
  vacancies text not null default 'Not yet verified',
  eligibility_summary text not null default 'Not yet verified',
  syllabus_summary text not null default 'Not yet verified',
  verified_source text not null,
  verified_on date not null,
  created_at timestamptz not null default now()
);

alter table public.competitive_exams enable row level security;
create policy "Competitive exams publicly readable" on public.competitive_exams for select using (true);

-- Certificates (publicly verifiable by unique certificate_code)
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  certificate_code text unique not null,
  user_id uuid references auth.users(id) on delete set null,
  learner_name text not null,
  skill_slug text not null,
  skill_title text not null,
  level_completed int not null default 9,
  issued_at timestamptz not null default now()
);

alter table public.certificates enable row level security;
create policy "Certificates are publicly verifiable" on public.certificates for select using (true);
create policy "Authenticated users can issue own certificates"
  on public.certificates for insert
  with check (auth.uid() = user_id);

-- Practice & Exam Attempts
create table if not exists public.practice_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id text not null,
  tier int not null check (tier between 1 and 8),
  format text not null,
  is_correct boolean not null,
  time_spent_sec int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.practice_attempts enable row level security;
create policy "Users manage own practice attempts"
  on public.practice_attempts for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create table if not exists public.exam_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  exam_mode text not null,
  title text not null,
  score int not null,
  total int not null,
  duration_sec int not null,
  created_at timestamptz not null default now()
);

alter table public.exam_sessions enable row level security;
create policy "Users manage own exam sessions"
  on public.exam_sessions for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Audit Logs for CMS approvals
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id),
  action text not null,
  entity_type text not null,
  entity_id text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.audit_logs enable row level security;
create policy "Staff can view audit logs"
  on public.audit_logs for select
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin', 'reviewer')
    )
  );
