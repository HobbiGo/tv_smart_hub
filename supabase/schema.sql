-- SMART TV HUB schema. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.media_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  category text not null default 'Film' check (category in ('Film','Serial','Dokumenter','Acara','TV Live')),
  poster_url text not null default '',
  playback_url text not null default '',
  content_type text not null default 'video' check (content_type in ('video','hls','live')),
  year integer,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  rights_reference text not null default '',
  origin_country text not null default '',
  subtitle_language text not null default '',
  subtitle_url text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists media_items_public_idx on public.media_items (is_published, is_featured desc, created_at desc);
create or replace function public.set_updated_at() returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end; $$;
drop trigger if exists media_items_updated_at on public.media_items;
create trigger media_items_updated_at before update on public.media_items for each row execute function public.set_updated_at();
-- Service-role key is used only by server routes. Do not expose it in browser code.
alter table public.media_items enable row level security;
