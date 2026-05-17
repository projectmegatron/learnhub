-- LearnHub Academy production database schema for Supabase/PostgreSQL
-- Run this in Supabase SQL Editor when you move from in-memory MVP API to real persistent storage.

create extension if not exists "uuid-ossp";

create type user_role as enum ('student', 'teacher', 'admin');
create type course_status as enum ('draft', 'pending_review', 'approved', 'rejected');
create type payment_status as enum ('pending', 'verified', 'rejected');
create type submission_status as enum ('pending', 'graded', 'resubmit');

create table if not exists profiles (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text not null unique,
  phone text,
  role user_role not null default 'student',
  avatar text,
  password_hash text not null,
  permissions jsonb not null default '[]'::jsonb,
  is_suspended boolean not null default false,
  created_at timestamptz not null default now(),
  last_login_at timestamptz
);

create table if not exists courses (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  bangla_title text,
  slug text unique,
  category text not null default 'Law Education',
  price integer not null default 0,
  status course_status not null default 'pending_review',
  owner_teacher_id uuid references profiles(id),
  free_preview_module_count integer not null default 1,
  free_preview_lesson_count integer not null default 3,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists milestones (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid not null references courses(id) on delete cascade,
  title text not null,
  description text,
  sort_order integer not null default 1,
  is_locked boolean not null default false
);

create table if not exists modules (
  id uuid primary key default uuid_generate_v4(),
  milestone_id uuid not null references milestones(id) on delete cascade,
  title text not null,
  sort_order integer not null default 1,
  is_locked boolean not null default false
);

create table if not exists lessons (
  id uuid primary key default uuid_generate_v4(),
  module_id uuid not null references modules(id) on delete cascade,
  title text not null,
  duration text,
  video_asset_id text,
  is_locked boolean not null default false,
  quiz_id uuid,
  summary text,
  sort_order integer not null default 1
);

create table if not exists enrollments (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references profiles(id) on delete cascade,
  course_id uuid not null references courses(id) on delete cascade,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  unique(user_id, course_id)
);

create table if not exists payments (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references profiles(id),
  course_id uuid not null references courses(id),
  amount integer not null,
  method text not null,
  trx_id text,
  status payment_status not null default 'pending',
  verified_by uuid references profiles(id),
  created_at timestamptz not null default now(),
  verified_at timestamptz
);

create table if not exists written_questions (
  id uuid primary key default uuid_generate_v4(),
  module_id uuid not null references modules(id) on delete cascade,
  title text not null,
  description text not null,
  rubric jsonb not null default '{}'::jsonb
);

create table if not exists submissions (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid not null references courses(id),
  module_id uuid not null references modules(id),
  student_id uuid not null references profiles(id),
  answer_text text not null,
  file_urls jsonb not null default '[]'::jsonb,
  status submission_status not null default 'pending',
  score integer,
  teacher_feedback text,
  created_at timestamptz not null default now(),
  graded_at timestamptz
);

create table if not exists security_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references profiles(id),
  event text not null,
  severity text not null,
  ip_address text,
  device text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists ai_jobs (
  id uuid primary key default uuid_generate_v4(),
  requested_by uuid not null references profiles(id),
  agent_type text not null,
  input jsonb not null,
  output jsonb,
  status text not null default 'queued',
  human_review_required boolean not null default true,
  created_at timestamptz not null default now()
);
