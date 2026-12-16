# Data model

Everything in Trosmos belongs to one account. There are no shared or global
rows: every table that stores user content carries `user_id`, every query filters
on it, and `user_id` always comes from the verified session — never from the
client.

Postgres is the only store. Locally the app runs an **in-memory PGlite** database
so a checkout works with no setup (data resets when the dev server restarts);
with `DATABASE_URL` set it uses that database and data persists.

## Tables

### Identity (Better Auth, `migrations/0001_auth.sql`)

| Table | Purpose |
| --- | --- |
| `user` | Account record: email, name, image, timestamps. |
| `session` | Active sessions (token, expiry, IP, user agent). |
| `account` | Credentials and OAuth links (password hash lives here). |
| `verification` | Short-lived tokens for email verification and resets. |

`migrations/auth/` holds the platform's copy of this schema; it is deliberately
outside the top-level `.sql` glob so the platform can own it.

### Workspace and shell (`0002_trosmos.sql`)

| Table | Purpose |
| --- | --- |
| `os_profiles` | One row per user; created on first boot. |
| `os_settings` | The settings JSON document (themes, density, dock, widgets, PIN hash, DND…). |
| `workspaces` | Named workspaces with sort order and the active flag. |
| `window_layouts` | Open windows per workspace (position, size, z, payload, snapped state). |
| `desktop_layouts` | Desktop icons, dock pins and wallpaper override per workspace. |
| `apps_installed` | Per-user app enable/disable and install order. |
| `notifications` | In-OS notifications with read state, kind and payload. |
| `jobs` | Background work records (kind, state, attempts, errors). |
| `audit_logs` | Security-relevant events (sign-in, destructive actions). |
| `capabilities` | Per-user capability grants (`scope`, `resource`). |

### Filesystem

| Table | Purpose |
| --- | --- |
| `vfs_nodes` | The tree: path, parent, name, kind (`file`/`dir`), mime, size, content (text or base64), trashed flag, starred, timestamps. |
| `vfs_versions` | Immutable content snapshots per file, written before an overwrite. |
| `file_tags` | `(path, tag)` pairs used by search and the tag browser. |
| `file_comments` | Per-file comments anchored to a path. |
| `share_grants` | Read-only share links: token, path, expiry, revocation. |
| `recent_items` | Most-recently-opened paths per user. |
| `favorites` | Pinned paths. |
| `clipboard_items` | Cross-window clipboard history. |

Paths are normalised (`/Home/Documents/notes.md`), system paths (`/Home`,
`/Home/Desktop`, …) are protected, and names are sanitised before they reach SQL.
Uploads are size-capped and quota-checked (`getStorageStats`).

### Productivity

| Table | Purpose |
| --- | --- |
| `notes` | Notes with folder, content, tags, wiki links, timestamps. |
| `note_folders` | Folder tree for notes. |
| `todos` | Tasks: status, priority, due date, reminder time, project, notes. |
| `calendar_events` | Events: start/end, all-day, location, recurrence rule, reminder minutes, last-reminded timestamp. |
| `search_history` | Recent queries (only kept when the user leaves the setting on). |

Recurrence is stored as a compact rule string and expanded on read
(`lib/trosmos/recurrence.ts`); expansion is bounded so a bad rule cannot generate
an unbounded set.

### AI

| Table | Purpose |
| --- | --- |
| `ai_conversations` | Conversations with title and timestamps. |
| `ai_messages` | Messages with role, content and serialised tool calls. |
| `ai_tool_invocations` | Every tool call: name, arguments, result, status (`executed`, `pending_confirmation`, `denied`, `error`). |
| `ai_memories` | Durable facts the user asked the copilot to remember. |

### Offline queue and shell

| Table | Purpose |
| --- | --- |
| `mutations` | Server-side record of replayed offline mutations, keyed by idempotency key. |
| `shell_aliases` | User aliases for the sandboxed shell. |
| `shell_history` | Command history for the shell. |

## Ownership rules

1. **Every handler is wrapped** in `authMiddleware`; there is no unauthenticated
   path to user data.
2. **Every predicate includes `user_id`** — including updates and deletes, so a
   guessed id from another account is a no-op rather than a leak.
3. **Cross-row integrity is checked in application code**: moving a file into a
   folder verifies both rows belong to the caller; sharing verifies the source
   path.
4. **Destructive operations are explicit**: trash is a flag; permanent delete is
   a separate call; account deletion requires the literal confirmation string.
5. **Share links are read-only** and scoped to a single path with optional
   expiry; revocation is immediate.

## Sizes and limits

- Uploads are capped per request and by the user's quota.
- ZIP import bounds entry count and total uncompressed size.
- Search results are limited (24 files plus tag hits) rather than unbounded.
- Layout and settings writes are coalesced client-side so a drag does not write
  per pixel.

## Migrations

Files live in `migrations/`, are applied in name order and recorded by name.
Migration `0003_trosmos_51.sql` adds the 5.1 fields that 6.0 extends (reminders,
recurrence, shares, versions). A fresh database gets `0001` → `0003`; a 5.1
database only gets what it is missing. See [`UPGRADING.md`](UPGRADING.md).
