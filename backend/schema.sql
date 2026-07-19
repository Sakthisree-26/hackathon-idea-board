-- Run this in Supabase: Project -> SQL Editor -> New query -> Run

create table if not exists ideas (
  id bigint generated always as identity primary key,
  title text not null,
  description text,
  created_at timestamptz not null default now()
);
