-- Add Asian film/drama metadata without changing existing media rows.
alter table public.media_items
  add column if not exists origin_country text not null default '',
  add column if not exists subtitle_language text not null default '',
  add column if not exists subtitle_url text not null default '';
