# Changelog

All notable changes to Trosmos OS. Dates are release dates; versions follow
[Semantic Versioning](https://semver.org/).

## 6.0.0 — continuation slice, 2026-12-15

Hardening, offline shell and deep links on top of the daily-driver release.

- **Viewer XSS closed.** Stored HTML/SVG/JS now renders as inert source
  text, never as executable documents; PDFs open in a fully sandboxed
  frame, images/media through safe elements, everything else downloads.
- **Real share links.** Sharing a file or folder copies a
  `/share/<token>` link; pasting that link (here or in Files) opens the
  shared item with a safe preview. No more tokens shown in browser prompts.
- **Deep links.** `/app/files`, `/app/settings`, `/app/notes?path=…` open
  straight into the app; unknown apps say so instead of failing silently.
- **Offline app shell.** A service worker caches the shell so Trosmos
  reloads without a connection and prompts to reload when a new build
  is ready. API data is never cached.
- **Faster first open.** Every app loads as its own chunk on first use,
  with a per-window crash boundary that offers "Reload app" instead of
  taking the desktop down.
- **AI budget you can trust.** Per-user AI limits now live in the
  database (20/min, 300/day) instead of memory, your chosen AI model is
  actually used, and confirmed AI actions report readable results.
- **Dev data persists** across server restarts, and 50+ server endpoints
  now validate their inputs with typed errors.

## 6.0.0 — 2026-12-15

The "daily driver" release. Every surface was either rebuilt or audited, and the
OS now behaves like software you can live in rather than a demo.

### Added

- **Appearance engine.** 16 shipped themes — Midnight, Daylight, AMOLED, high
  contrast (dark and light), Sepia, Solarized (dark and light), Nord, Dracula,
  Gruvbox, Rosé Pine, Catppuccin Mocha/Macchiato/Frappé/Latte — plus a custom
  theme builder with JSON import/export and a live WCAG contrast report for the
  theme in use.
- **14 procedural wallpapers** that repaint with the theme, dim to taste and
  freeze under reduce-motion.
- **Automatic light/dark** that follows the OS preference or your own schedule.
- **Design tokens everywhere.** Components read semantic CSS variables, so one
  theme change repaints windows, menus, terminal ANSI colours, syntax
  highlighting and charts together.
- **Desktop widgets** for clock, agenda, tasks, quick note and system health,
  each collapsible and backed by real data.
- **Mission Control**, a window switcher and a keyboard-first command palette
  with debounced server search.
- **Menu bar** with working File/Edit/View/Window/Help menus and a live status
  cluster.
- **Dock** with pinned and running apps, context menus and a left-rail position;
  a separate mobile dock on phones.
- **Session lock** with an optional PIN and automatic idle lock.
- **Settings** rebuilt around Appearance, Wallpaper, Desktop, Notifications,
  Security, Accessibility, Storage, Privacy, Account, Sessions, AI and About.
- **Documentation set**: architecture, data model, AI tools, theming, app SDK,
  security, upgrading, audit, roadmap and this changelog.

 ### Changed

- The shell is composed from focused components (`Desktop`, `MenuBar`, `Dock`,
  `StartMenu`, `Widgets`, `CommandPalette`, `NotificationCenter`,
  `MissionControl`, `WindowSwitcher`, `ContextMenu`, `LockOverlay`) instead of a
  single ~950-line file.
- Settings writes go through one coalescing writer, so dragging a slider costs
  one request instead of one per frame, and the UI repaints immediately.
- Window layouts are clamped to the current viewport when they are restored, so
  a layout saved on a 27" monitor opens sensibly on a phone.
- Clock formatting is unified (`formatClock`/`formatLongDate`), so the menu bar,
  widgets, lock screen and reminders always agree.
- The theme is applied before first paint from a mirror in `localStorage`, which
  removes the flash of the wrong theme on reload.
- Lint ignores generated Worker build output; the remaining warnings are
  compiler-readiness hints, documented in `eslint.config.mjs`.

### Fixed

- Light themes were incomplete: apps, dialogs and chrome used white-alpha
  utilities that disappeared on light backgrounds. Every `bg-white/*`,
  `border-white/*` and hard-coded status colour now uses semantic tokens.
- Windows: the npm CLI shim failed to spawn Vite (`ENOENT`) — the env wrapper
  now runs through the shell on `win32`.
- The built-output preview script was Linux-only; it now frees the port with
  `netstat`/`taskkill` on Windows too.
- `startup.sh` hard-coded `/workspace` and `/tmp`; it is now relative to the
  checkout and logs under `.runtime/`.
- ZIP import and the atomic-write helper now preserve the original error as
  `cause` instead of losing it.
- Dead assignments in the AI tool loop, search tag lookup and reminder query were
  removed, along with a window-resize handler that read a ref during render.

## 5.1.0

- Workspaces, share links, file versions, the terminal, notifications and the
  first AI copilot.

## 5.0.0

- Initial public Trosmos OS: window manager, files, notes, tasks, calendar.
