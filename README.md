# Trosmos OS 6.0

An operating environment for the browser: a real filesystem, notes, tasks,
calendar, terminal, editor, media viewer and an AI copilot that acts on your data
— all inside one window manager with 16 themes, 14 wallpapers and desktop
widgets.

Trosmos is not a demo. Everything you create is stored in Postgres, scoped to
your account, and survives reloads, devices and deploys.

```
npm install
npm run dev          # http://localhost:8080
```

## What's in the box

| Area | What it does |
| --- | --- |
| **Files** | Virtual filesystem with folders, tabs, drag-and-drop upload, tags, comments, version history, trash, zip/unzip, sharing links and a storage quota. |
| **Editor** | Code/text editing with syntax highlighting, find, autosave, per-file versions and restore. |
| **Notes** | Folders, wiki links (`[[note]]`), tags and full-text search. |
| **Tasks** | Status, priority, due dates, reminders, filters and projects. |
| **Calendar** | Day/week/month views, recurrence rules, all-day events and reminders. |
| **Terminal** | A sandboxed shell over the same VFS — pipelines, redirects, aliases, history. Not a host shell. |
| **Trosmos AI** | Grok-backed copilot with 33 tools over your files, notes, tasks and calendar. Mutations are confirmation-gated. |
| **Shell** | Window manager with snapping, Mission Control, window switcher, workspaces, dock, menu bar, widgets, command palette, notification centre, lock screen. |
| **Appearance** | 16 themes (dark, light, high-contrast, AMOLED, Solarized, Nord, Dracula, Gruvbox, Rosé Pine, Catppuccin), custom theme builder with JSON import/export, 14 procedural wallpapers, accent picker, density/radius/blur/text-scale controls, automatic light/dark by system or schedule, and a live WCAG contrast report. |

## Keyboard

| Keys | Action |
| --- | --- |
| `Ctrl/Cmd + K` | Command palette |
| `Ctrl/Cmd + /` | Trosmos AI |
| `Ctrl/Cmd + Space` | Launcher |
| `Ctrl/Cmd + Up` | Mission Control |
| `Alt + Tab` | Cycle windows |
| `Ctrl/Cmd + W` / `M` / `Shift+M` | Close / minimize / maximize |
| `Ctrl/Cmd + Alt + ← → ↑` | Snap left / right / full |
| `Ctrl/Cmd + Alt + Q` | Quarter tile |
| `Ctrl/Cmd + L` | Lock screen |
| `Ctrl/Cmd + E` / `` ` `` | Files / Terminal |
| `Ctrl/Cmd + Alt + 1…3` | Switch workspace |
| `Ctrl/Cmd + 1…7` | Open dock app |

`Mod` is `Cmd` on macOS and `Ctrl` elsewhere. The full map lives in
**Settings → Accessibility → Shortcut map**.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Dev server on `0.0.0.0:8080` with HMR. |
| `npm run build` | Production build, then pending database migrations. |
| `npm run preview:restart` | Serve the built output on `:8081` for a real-browser check. |
| `npm run typecheck` | TypeScript, no emit. |
| `npm run lint` | ESLint (errors fail the gate, warnings are advisory). |
| `npm test` | Unit tests for paths, MIME, terminal parsing, recurrence, zip, themes, PINs and the v5.1 upgrade. |
| `npm run check:auth` | Compares the running dev server and the next build's auth flag; exits non-zero when they diverge. |

## Configuration

Server-side environment (injected by the platform; never commit a `.env`):

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Postgres connection string. Absent locally → in-memory PGlite. |
| `BETTER_AUTH_SECRET` | Session signing secret. |
| `XAI_API_KEY` | Server-only Grok access for Trosmos AI. Without it the copilot reports that it is unavailable rather than faking a reply. |
| `TROS_DEPLOY_TARGET` | `cloudflare` switches the build to the Worker target; otherwise Vercel. |
| `VITE_AUTH_ENABLED` | Whether sign-in UI is shown (set by the platform wrapper). |

## Documentation

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — how the shell, server and data fit together
- [`docs/DATA_MODEL.md`](docs/DATA_MODEL.md) — every table and how ownership works
- [`docs/AI_TOOLS.md`](docs/AI_TOOLS.md) — the copilot tool surface and confirmation contract
- [`docs/THEMING.md`](docs/THEMING.md) — token layers, adding themes, contrast rules
- [`docs/APP_SDK.md`](docs/APP_SDK.md) — writing an app, and the `window.trosmos` scripting surface
- [`docs/SECURITY.md`](docs/SECURITY.md) — auth model, isolation, headers, threat model
- [`docs/UPGRADING.md`](docs/UPGRADING.md) — moving a 5.1 account to 6.0
- [`docs/AUDIT.md`](docs/AUDIT.md) — the 6.0 audit and what it changed
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — shipped phases and what comes next
- [`CHANGELOG.md`](CHANGELOG.md) — release notes

## License

Proprietary. All rights reserved.
