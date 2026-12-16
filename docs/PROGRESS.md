# Trosmos OS 6.0 — Progress ledger

_Last updated: 2026-12-15 (continuation session). Read this first each turn._

## Now

Continuation slice landed: hardening + offline + deep links (see Done).
Verified on dev AND built output (sign-up → desktop → `/app/notes`,
`/app/viewer`, unknown-app, mobile lock; zero console errors).
Next slices in `## Next`.

## Done

- **A1/W2.1 Viewer XSS closed.** `src/lib/trosmos/viewer.ts` classifies
  untrusted files (dangerous kinds always source text); `ViewerApp`
  renders HTML/SVG/JS as inert `<pre>` text, PDFs in a fully sandboxed
  iframe with forced `application/pdf`, raster images via `<img>`,
  media via media elements, other types download-only. Evidence:
  `viewer.test.ts` (5 tests), browser QA screenshots.
- **A10 Atlas** already validated http(s)+non-same-origin; added
  "Open externally" for embed-blocked pages.
- **A8/W5.3 deep links + share URLs.** New routes `/app/$appId`
  (optional `?path=`) and `/share/$token`; Files share creation now
  copies a real `/share/<token>` link (no `window.prompt`), token
  inputs accept pasted URLs (`tokenFromShareInput`). Unknown apps and
  revoked/expired shares have real not-found/error states.
- **A7/W11 service worker.** `public/sw.js` (shell cache only; never
  caches `/api/`, `_serverFn`, auth, or cross-origin), registrar with
  "new version ready — reload" prompt, production-only registration.
  Evidence: `sw.test.ts`.
- **A16/W5.2 lazy apps.** All 23 apps are `React.lazy` chunks with a
  per-window error boundary (reload-app recovery) and Suspense loading
  state in `src/apps/host.tsx`.
- **A9/W1.8 persistent dev DB.** PGlite now uses `.trosmos-pgdata`
  (override `TROSMOS_PGLITE_DIR`, `memory` for throwaway). Dev data and
  sessions survive restarts.
- **A2/W2.3 runtime validation (partial, strangler).** New
  `src/lib/trosmos/schemas.ts` (zod) wired into 50+ server functions:
  all path/id-only handlers, file create/write, bulk ops, shares,
  comments/tags, AI chat/confirm, shell, clipboard, memory, settings
  (size-bounded record), profile, zip create/extract, account-delete
  confirmation, note create. Evidence: `schemas.test.ts` (6 tests).
  ~26 identity validators remain (listed in UNVERIFIED.md).
- **A4/W10.1 AI budget durable.** In-process `rateBuckets` Map replaced
  by `ai_usage_events` table (migration `0004_ai_limits.sql`): insert-
  then-count, 20/min and 300/day per user, typed 429s. `aiModel`
  setting now honored everywhere (`resolveAiModel`, validated);
  `aiStatus` reports the user's model.
- **A12 partial:** confirmed AI tools now write a readable summary
  message into the conversation (and return `summary`); the client no
  longer dumps raw JSON into chat. The model still does not get a
  follow-up turn after confirmation — see UNVERIFIED.md.
- `AGENTS.project.md` = the masterpiece prompt (project override of the
  demo-quality default).
- Gates: typecheck clean, `npm test` 289 pass / 2 skipped, `check:auth`
  green, eslint 0 errors on touched files (22 warnings, mostly the
  codebase's pre-existing set-state-in-effect pattern).
- **Build fixed.** `vite.config.ts` imported the Nitro plugin from
  `nitro`, which no longer exports it in the installed rc; now
  `nitro/vite`. `npm run build` succeeds; client output is 21 chunks
  (Settings/Files/Utilities/etc. all split; largest app chunk Desktop
  110 KB, framework index 493 KB).
- **Deep-link race fixed.** Opening an app before `hydrateLayout`
  finished got clobbered by layout restore. Store now exposes
  `layoutReady` (set at the end of `hydrateWorkspace`); `/app/$appId`
  and the share page's "Open in Trosmos" wait for it. Verified in
  browser QA (Notes window + Viewer error state render).
- **Preview-port auth.** Loopback `:8081` trusted origins added
  (see PLATFORM_TOUCHPOINTS) so sign-up works on the built preview.

## Decisions

- D1 (Cloudflare primary) **superseded by evidence**: `vite.config.ts`
  already gates Cloudflare behind `TROS_DEPLOY_TARGET=cloudflare` and
  builds Vercel/Nitro by default. Left as-is; not re-litigated here.
- Share landing requires sign-in (token alone never serves data to
  anonymous visitors) — safer default until a true public-share viewer
  with rate limiting is built (W2.6 remainder).
- Dev DB persists by default (W1.8); production Neon path untouched.

## Unverified assumptions

- Real Neon Postgres + Cloudflare/Vercel production runtime not
  exercised from this Windows workspace (no credentials). Migration
  0004 uses only portable SQL (`date_trunc`, `filter`, intervals).
- PDF rendering inside `sandbox=""` iframe verified by code path and
  browser QA where possible; a Download button always backs it up.
- ~26 server functions still use identity validators (workspaces,
  todos/calendar bulk, notifications, backup/restore, offline queue,
  shell history, window layouts). Next slice should migrate them.
- Transactions (A3/W3.1), CodeMirror editor (D2), full-text search
  (D9), AI streaming (D10) not started in this slice.

## Blocked

- None blocking. Production deploy credentials absent → unverified
  items above instead of claims.

## Next

1. Browser QA: desktop+mobile smoke on dev, then build + preview smoke.
2. Migrate remaining ~26 identity validators to zod schemas.
3. `withTx` helper + transactional multi-step VFS ops (A3).
4. AI streaming + model-sees-confirmation-result follow-up turn (A12).
5. E2E flow test: sign-up → create/share file → open `/share/<token>`
   as second user → theme switch persists.
