# Architecture

Trosmos OS is a single-page operating environment built on **TanStack Start**
(React 19, Vite 8) with **Tailwind v4** for styling and **Postgres** for all
persistence. There is no client-side database: the shell is a view over server
functions, and every read and write is authorised by the session.

```
┌───────────────────────────── browser ─────────────────────────────┐
│  routes/__root.tsx   document shell, pre-paint theme bootstrap    │
│  routes/index.tsx    boot splash → sign-in gate → OS              │
│  os/                 desktop shell (windows, dock, menus, widgets)│
│  apps/               23 apps mounted inside windows               │
│  lib/theme/          tokens → CSS variables                        │
│  lib/trosmos/api.ts  112 typed server-function clients            │
└──────────────────────────────┬────────────────────────────────────┘
                               │  RPC (createServerFn)
┌──────────────────────────────┴────────────────────────────────────┐
│  lib/auth/middleware.ts   assertSameSiteRequest → requireUserId    │
│  lib/trosmos/platform*.server.ts   domain logic                   │
│  lib/trosmos/vfs*.server.ts        virtual filesystem             │
│  lib/trosmos/ai.server.ts          Grok tool loop                 │
│  lib/trosmos/shell.server.ts       sandboxed shell                │
└──────────────────────────────┬────────────────────────────────────┘
                               │  SQL
                        ┌──────┴───────┐
                        │   Postgres   │  (in-memory PGlite locally)
                        └──────────────┘
```

## Layers

### Document shell (`src/routes`)

`__root.tsx` renders the `<html>` document, mounts `<AuthProvider>`, keeps the
platform's `<PreviewHostBridge />` and runs a tiny inline script that reads the
theme mirror from `localStorage` and applies the CSS variables **before** the
first paint. That is why reloading never flashes the wrong theme.

`index.tsx` decides what the visitor sees: a boot splash while the session
resolves, the sign-in screen when auth is on and there is no user, otherwise the
desktop.

### Shell (`src/os`)

The shell is composition, not a monolith:

| File | Responsibility |
| --- | --- |
| `Desktop.tsx` | Lifecycle: boot query, workspace hydration, keyboard map, autosave, desktop icon drag/rubber-band/drop, auto-lock timer. |
| `store.ts` | Zustand store for windows, workspaces, dock, icons, overlays, settings. Exposes `window.trosmos` for scripting. |
| `Window.tsx` | Window chrome, drag, resize, snapping, app host. |
| `MenuBar.tsx` | App menus, status cluster, clock. |
| `Dock.tsx`, `StartMenu.tsx` | Pinned/running apps, launcher with categories and search. |
| `Widgets.tsx` | Clock, agenda, tasks, quick note, system health. |
| `CommandPalette.tsx` | Debounced server search over files, notes, tasks, events and commands. |
| `NotificationCenter.tsx` | Self-querying notification list, DND, task actions. |
| `MissionControl.tsx`, `WindowSwitcher.tsx` | Overview and Alt-Tab. |
| `LockOverlay.tsx`, `LockScreen.tsx` | Session lock (PIN) and sign-in. |
| `use-theme.ts`, `Wallpaper.tsx`, `settings-sync.ts` | Theme application, wallpapers, coalesced settings writes. |

State that must survive a reload is server state; state that is per-device
(dock position on a phone vs a desktop, collapsed widgets, last palette query)
lives in `localStorage`.

### Apps (`src/apps`)

Apps are plain React components. `host.tsx` maps `appId` → component and passes
the window payload. `catalog.ts` is the single source of truth for ids, names,
icons, colours, categories, default window sizes and minimum sizes.

Adding an app does not require touching the store or the window manager — see
[`APP_SDK.md`](APP_SDK.md).

### Server (`src/lib/trosmos/*.server.ts`)

- `platform.server.ts` — workspaces, layout, settings, notifications, reminders,
  search, stats, activity.
- `platform-extra.server.ts` — search history, memories, sessions, backup, import,
  automation, tags and comments.
- `vfs.server.ts` / `vfs-extra.server.ts` — the virtual filesystem: nodes,
  versions, trash, shares, quotas.
- `ai.server.ts` — the Grok chat loop and its tool implementations.
- `shell.server.ts` — the sandboxed shell (aliases, history, pipelines).
- `api.ts` — the typed client surface: 112 `createServerFn` declarations, each
  middleware-wrapped.

### Auth (`src/lib/auth`)

Better Auth supplies the session; `middleware.ts` wraps every server function
with `authMiddleware`, which:

1. rejects cross-site/sibling scripted requests (`assertSameSiteRequest`),
2. resolves the caller's user id from the session cookie (or the preview's
   bearer token),
3. passes `userId` to the handler.

Handlers never accept a user id from the client. See
[`SECURITY.md`](SECURITY.md).

### Data (`src/lib/db.ts`, `migrations/`)

`getSql()` returns a Postgres client: a pooled `pg` client when `DATABASE_URL` is
set, otherwise an in-memory PGlite instance so a fresh checkout runs with zero
setup. Migrations are plain `.sql` files applied in name order and recorded in a
`_migrations` table; `npm run build` applies any pending ones.

## Request flow

1. The client calls a server function through `api.ts`.
2. `authMiddleware` verifies the session and yields `userId`.
3. The handler reads/writes Postgres with `user_id` in every predicate.
4. The client decodes the result (`decode<T>`) and updates local state.

Mutating calls that must survive an offline moment go through
`lib/trosmos/offline.ts`: they are queued in `localStorage` with an idempotency
key and replayed on reconnect against `applyMutationFn`.

## Rendering and performance

- The desktop only mounts once settings and the active workspace have loaded, so
  windows never flash at the wrong position.
- Windows keep their app mounted while minimised (state survives), but only
  focused windows repaint on store changes.
- Theme application writes ~90 CSS variables once per change; components read
  variables rather than theme objects, so switching themes re-styles without
  re-rendering the tree.
- Wallpapers are CSS gradients (no image downloads) and freeze when the user asks
  for reduced motion.

## Deployment

| Target | How |
| --- | --- |
| **Vercel** (primary) | `nitro({ preset: "vercel", serverDir: "./server" })` is added for `build`/`preview`; `vercel.json` is not needed. |
| **Cloudflare** (secondary) | `TROS_DEPLOY_TARGET=cloudflare` swaps in `@cloudflare/vite-plugin` and the Worker entry under `.cloudflare/`. |

The Nitro build also sets baseline security headers and long-lived caching for
content-hashed assets (`vite.config.ts`).

Server code must be Vercel-safe: no runtime filesystem writes, no Node-only APIs
at import time, no hard-coded hosts or secrets.
