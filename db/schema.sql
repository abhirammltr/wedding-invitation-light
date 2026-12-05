-- Run this once against your database (Neon/Vercel Postgres console's SQL
-- editor, or `psql "$DATABASE_URL" -f db/schema.sql`).

create table if not exists rsvps (
  id bigserial primary key,
  created_at timestamptz not null default now(),
  name text not null,
  attending text not null check (attending in ('yes', 'no')),
  events text[] not null default '{}',
  message text
);

create table if not exists analytics_events (
  id bigserial primary key,
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('pageview', 'scroll_bottom'))
);
