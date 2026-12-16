# Upgrading

Trosmos 6.0 is an in-place upgrade: same database, same account, same files.
Nothing needs exporting first, and no manual SQL is required.

## What happens automatically

### 1. Schema

`npm run build` runs `npm run db:migrate`, which applies every unapplied file in
`migrations/` in name order and records it by name. A 5.1 database already has
`0001`–`0003`; a fresh one gets all three. Both paths converge on the same
schema, because every migration is written additively (`create table if not
exists`, `alter table … add column if not exists`).

Up yours:

| From | Applied |
| --- | --- |
| 5.0 | `0002_trosmos.sql`, `0003_trosmos_51.sql` |
| 5.1 | nothing new is required; 6.0 is client-side plus settings defaults |
| fresh | `0001_auth.sql`, `0002_trosmos.sql`, `0003_trosmos_51.sql` |

### 2. Settings

`getSettings()` returns `{ ...DEFAULT_SETTINGS, ...stored }`, so any key added in
6.0 (accent, custom themes, wallpaper, widgets, density, motion, auto-lock, DND,
quiet hours, contrast settings) appears with its default the first time the
account loads. Unknown keys from older versions are ignored rather than deleted,
so a downgrade still works.

### 3. Themes

5.1 stored `theme: "dark"` / `"light"`. Those ids are remapped through
`LEGACY_THEME_IDS` (`dark → midnight`, `light → daylight`), so the first boot
after upgrading looks like the last one, and the new gallery starts from there.

### 4. Layout

Window positions are clamped to the current viewport on hydrate. A layout saved
on a 27" monitor does not land off-screen on a laptop, and a phone opens the
active app full-screen instead of trying to place a 1200 px window.

### 5. Apps

The catalog is code, not data: new apps appear, removed ones disappear, and the
per-account `apps_installed` rows keep enable/disable state. Pinned dock ids that
no longer exist are dropped from the dock rather than rendering a blank tile.

## Operator steps

```bash
npm install
npm run db:migrate     # or just npm run build, which includes it
npm run typecheck
npm test
npm run lint
npm run build
```

With `DATABASE_URL` set, migrations run against that database. Without it, the
dev server uses an in-memory PGlite database, which is wiped on restart — that is
the intended zero-setup local mode, not a bug.

## If something looks wrong

| Symptom | Cause and fix |
| --- | --- |
| Flat grey desktop, no wallpaper | A 5.1 `wallpaper` value that no longer exists. Settings → Wallpaper → pick one; the choice persists. |
| Text unreadable after upgrade | A 5.1 accent on a light theme. Settings → Appearance → reset accent, or run the contrast report. |
| Windows open off-screen | Resize the browser once; layout clamping rewrites the saved positions. |
| Dock tile is blank | A pinned app id that no longer exists. Settings → Desktop → reset dock. |
| "Trosmos could not load your workspace" | The server function failed. Check the session is valid; if it persists, sign out and back in. |

## Rolling back

The 6.0 migrations are additive only, so an older build can read a 6.0 database
(extra columns and tables are ignored). Rolling back loses 6.0-specific settings
keys, which is why they are ignored rather than dropped.
