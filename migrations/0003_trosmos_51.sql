-- Trosmos OS 5.1 schema evolution
-- Additive: shares, comments, tags, note folders, desktop layouts,
-- shell history/aliases, conversation pins, mutation queue fields.

create table if not exists share_grants (
  id text primary key,
  user_id text not null,
  token text not null unique,
  path text not null,
  title text,
  expires_at timestamptz,
  revoked_at timestamptz,
  access_count integer not null default 0,
  last_accessed_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists share_grants_user_idx on share_grants (user_id, created_at desc);
create index if not exists share_grants_token_idx on share_grants (token);

create table if not exists file_comments (
  id text primary key,
  user_id text not null,
  path text not null,
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists file_comments_user_path_idx on file_comments (user_id, path, created_at);

create table if not exists file_tags (
  user_id text not null,
  path text not null,
  tag text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, path, tag)
);
create index if not exists file_tags_user_tag_idx on file_tags (user_id, tag);

create table if not exists note_folders (
  id text primary key,
  user_id text not null,
  parent_id text,
  name text not null,
  path text not null,
  created_at timestamptz not null default now(),
  unique (user_id, path)
);
create index if not exists note_folders_user_idx on note_folders (user_id, parent_id);

create table if not exists desktop_layouts (
  user_id text not null,
  workspace_id text not null,
  icons_json text not null default '[]',
  dock_json text,
  wallpaper text,
  updated_at timestamptz not null default now(),
  primary key (user_id, workspace_id)
);

create table if not exists shell_aliases (
  user_id text not null,
  name text not null,
  command text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, name)
);

create table if not exists shell_history (
  id text primary key,
  user_id text not null,
  command text not null,
  cwd text,
  created_at timestamptz not null default now()
);
create index if not exists shell_history_user_idx on shell_history (user_id, created_at desc);

alter table notes add column if not exists folder_id text;
alter table notes add column if not exists folder_path text;

alter table ai_conversations add column if not exists pinned boolean not null default false;

alter table mutations add column if not exists error text;
alter table mutations add column if not exists payload_json text;
alter table mutations add column if not exists applied_at timestamptz;

alter table todos add column if not exists calendar_event_id text;
alter table calendar_events add column if not exists last_reminded_at timestamptz;
alter table todos add column if not exists last_reminded_at timestamptz;
alter table calendar_events add column if not exists next_remind_at timestamptz;
