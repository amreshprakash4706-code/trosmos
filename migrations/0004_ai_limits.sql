-- 0004: durable AI usage accounting (A4 / W10.1).
-- Replaces the in-process rateBuckets Map, which vanished on every cold
-- start and never existed across serverless isolates. Every AI chat call
-- inserts one row; limits are enforced by counting rows in a window.
create table if not exists ai_usage_events (
  id text primary key,
  user_id text not null,
  kind text not null default 'chat',
  created_at timestamptz not null default now()
);
create index if not exists ai_usage_events_user_created_idx
  on ai_usage_events (user_id, created_at desc);
