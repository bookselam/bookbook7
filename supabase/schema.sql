-- Peace Book editorial dashboard schema.
-- Run in the Supabase SQL Editor before using article management.
create extension if not exists pgcrypto;

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  author text not null,
  profession text,
  language text not null,
  region text not null,
  text text not null,
  status text not null default 'draft'
    check (status in ('draft', 'pending', 'approved', 'rejected')),
  cover_image_url text,
  cover_image_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists articles_status_created_at_idx
  on public.articles (status, created_at desc);

create index if not exists articles_created_at_idx
  on public.articles (created_at desc);

alter table public.articles enable row level security;
grant all on public.articles to service_role;

-- Uploads are performed by the server using SUPABASE_SERVICE_ROLE_KEY.
-- Public bucket is needed for public image URLs rendered in the review queue.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'article-covers',
  'article-covers',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
