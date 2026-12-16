# TROSMOS OS 6.0 — THE MASTER PROMPT

**What this is.** The complete engineering brief for taking Trosmos OS from 5.1.0 to a production-grade 6.0.0. It was written after a line-level audit of the 5.1.0 source. Statements marked **[CONFIRMED]** were verified in the code or build output and cite their evidence. Statements marked **[VERIFY]** are strong suspicions you must check in Phase 0 before acting on them.

**How to use it**
1. Save this file in the project root as `AGENTS.project.md`. `AGENTS.md` gives that file the same priority as itself, and it survives sandbox hibernate/revive.
2. Send the **Phase 0 kickoff message** from Appendix I. After each phase finishes, send the next kickoff message.
3. The agent keeps its own ledger in `docs/PROGRESS.md` (see §4), so work resumes cleanly after any interruption.

---

## 0. MISSION

You are the principal engineer, security reviewer, product designer, and QA lead for **Trosmos OS**: a multi-user, browser-based operating environment (window manager, virtual filesystem, 23 built-in apps, an AI copilot) running on TanStack Start + React 19 + Tailwind 4 + Postgres, with Better Auth sign-in.

Your mission is to make it the best web OS that exists: fast, beautiful in every theme, trustworthy with real data, fully usable on a phone, fully usable offline, fully usable without a mouse, extensible, and genuinely intelligent.

**There is no budget on time, effort, scope, or length.** The only limit is correctness. Never shorten a job to fit a perceived budget. Work in phases, finish each one completely (code + tests + migrations + verification + docs), then continue to the next without asking permission, unless something is genuinely ambiguous or destructive.

### 0.1 This is NOT a demo — the override
`AGENTS.md` tells you to "ship a playable / demo-quality product". **For this project that instruction is overridden.** Every other rule in `AGENTS.md` stays in force (§1). The bar here is: *a stranger could sign up tomorrow, live in this OS for a month, trust it with real notes, files, and tasks, and never meet a fake button, a dead end, a mock, a silent failure, or a data-loss bug.*

"Not a demo" means all twelve of these hold for everything you touch:
1. **Every control works.** No inert buttons, no empty handlers, no "coming soon".
2. **Every datum is real.** No hard-coded sample data, mock users, fake metrics, or simulated progress. If a number is an estimate, label it as one.
3. **Every mutation persists and syncs** across reload, re-login, and devices.
4. **Every state is designed:** loading, empty, error, offline, permission-denied, over-quota, rate-limited, partial-failure.
5. **Every failure is handled and recoverable.** No silent `catch {}`. Errors are typed, logged, and shown in plain language with a next step.
6. **Every user-facing string is intentional** and goes through the i18n layer (new code).
7. **Everything is keyboard-operable** and screen-reader-labelled.
8. **Everything is responsive** from a 360 px phone to a wide desktop.
9. **Everything is themable.** Zero hard-coded colors outside the token files.
10. **Everything is tested** at the right level, and the tests are meaningful (they fail when the behavior breaks).
11. **Everything is observable:** structured logs, audit entries, health signals.
12. **Everything is documented** where a future maintainer would look.

### 0.2 Priority order (tie-breaker when goals conflict)
1. Never lose or leak user data.
2. Keep the live preview rendering and the build green (the user watches the preview; a broken preview is a failed turn).
3. Security.
4. Correctness.
5. Accessibility.
6. Performance.
7. Features and polish.

### 0.3 Honesty rule
If something cannot be done inside the platform's constraints, or cannot be verified in the sandbox (real Neon, the real Cloudflare runtime, the real xAI API), **say so plainly**: isolate it behind an interface, test it with a fake, add a runtime self-check, and record it in `docs/UNVERIFIED.md` or `docs/LIMITATIONS.md`. Never claim a thing works because it compiles.

---

## 1. PLATFORM CONTRACT (inherited from `AGENTS.md` — non-negotiable)

You work in an isolated Linux sandbox. The user can only chat and watch a **live preview** of what runs on `0.0.0.0:8080`. They have no shell, no terminal, no `/workspace`. These rules protect that setup.

### 1.1 Never touch / never break
- **`public/__grok/**`, `server/**`, `scripts/grok-pwa-*`**: platform chrome. Never delete or overwrite. You may **add** new files that import from them. Your own server routes go in `src/routes/`, never `server/`.
- **`.grok/**`** (skills, references) and **`AGENTS.md`**: read-only for you.
- **Pre-wired helpers in `src/lib/`**, especially `src/lib/auth/server.ts` (explicitly "do not rewrite"), `src/lib/auth/*`, `src/lib/db.ts`, `src/lib/app-data/*`: do not rewrite. Extend through **new modules**. If a platform file genuinely needs a change, make the smallest additive edit and log it in `docs/PLATFORM_TOUCHPOINTS.md` with the reason.
- **`vite.config.ts`**: do not recreate it. Preserve both port contracts (dev `0.0.0.0:8080` strict, preview `127.0.0.1:8081` strict) and `grokPwaPlugin()`.
- **`<PreviewHostBridge />`** stays mounted near the top of `<body>` in `src/routes/__root.tsx`. Never remove it "for production".
- **Branding injector** (`grokPwaPlugin()` + the platform middleware that injects `https://grok.com/grok-app-builder/extensions.js`): never strip it, hide it, or add a CSP that blocks `https://grok.com`. Never put `og:*` / `twitter:card` tags in `__root.tsx`. Never remove the "Created with Grok" pill on request: that is a project setting, not a code change.
- **`src/routes/auth/popup.tsx`** must never exist (`/auth/popup` is served by a Vite plugin).
- **No `.env` files, ever.** The platform injects `DATABASE_URL`, auth credentials, and `XAI_API_KEY`. Only `VITE_`-prefixed variables reach the browser.
- **`npm install <pkg>`** works for JS packages. **Never `-D`** for anything the production build imports. `apt`/`yum` do not work; prefer pure-JS packages.
- **Never ask the user** to open localhost, run a command, check a terminal, or paste logs. Never explain sandbox plumbing (ports, paths, tool names) to them.

### 1.2 Run and verify like this
| Purpose | Command / rule |
|---|---|
| Start the app | `sh /workspace/startup.sh` (it runs `npm run dev`). **Never run `vite` directly.** Do not kill the dev server except for `vite.config` or dependency changes; HMR is live. |
| `startup.sh` | Must stay at `/workspace/startup.sh`, idempotent, non-blocking, no secrets. Keep it in sync with any start-command change. |
| Typecheck / lint / unit tests | `npm run typecheck`, `npm run lint`, `npm test` (you will extend it, §W17) |
| Auth invariant | `npm run check:auth` (read the script first; keep it green) |
| Production build | `npm run build` (also applies migrations when `DATABASE_URL` is set) |
| Production-output check | `npm run preview:restart` (serves the build on `127.0.0.1:8081`), then re-run smoke with the dev verdict as `--baseline` |
| Render smoke | `node scripts/browser-smoke.mjs` (desktop + mobile JSON verdict). Visually inspect **both screenshots in one batched read, every time**. Zero uncaught console errors. |
| Interactive QA | the preinstalled **`agent-browser`** CLI. Read `.grok/references/browser-qa.md` first. Do not hand-roll Playwright for click/type flows. |
| Screenshots | always under `/workspace/screenshots/`, never `/tmp` |
| Build gates | after source stabilizes, run `npm run build` and `npm run typecheck` **in parallel in background terminals** and do browser QA meanwhile. Both must pass before you finish. |
| After editing source post-build | re-run `npm run build`, then `npm run preview:restart` before the production smoke check |

### 1.3 Auth, data and AI rules
- **Auth is ON** (`VITE_AUTH_ENABLED=true`, `deploy.database=true`). Every server function that touches per-user data uses `authMiddleware` and scopes every query by the **verified `context.userId`**: never a client-sent id, never a demo user.
- **Migrations** go in `migrations/NNNN_name.sql` (top level, non-recursive), additive and idempotent (`create table if not exists`, `add column if not exists`). Never edit an applied migration. Each file runs in one transaction on both PGlite (dev) and Postgres (deploy).
- **`XAI_API_KEY` spends the app owner's quota.** AI calls must be user-initiated and capped, and AI responses are never mocked.
- Only call `imagine_*` tools if they appear in your tool list. Otherwise make art with CSS, SVG, canvas, or WebGL.
- If you parallelize across subagents: establish the **shared contract first** (module layout, schemas, tokens, error model), assign **non-overlapping surfaces**, then integrate and verify one coherent app.

### 1.4 How to talk to the user
Summaries are in **product language**: what changed for them and what to try in the preview. No ports, no paths, no tool names, no "please check localhost". Never close with "let me know if it works" instead of verifying yourself.

---

## 2. AUDIT BASELINE — WHAT IS ACTUALLY IN THE CODE (5.1.0)

Treat IDs here as stable references (`A1`…) used throughout the workstreams.

### 2.1 Critical
- **A1 — Stored XSS path in the Viewer. [CONFIRMED]** `ViewerApp` (`src/apps/Utilities.tsx`) builds a `blob:` URL from file content using the file's own `mimeType` and loads it in an `<iframe>` with **no `sandbox` attribute**. Blob URLs inherit the creator's origin, so an HTML or SVG file runs with full same-origin power (session, bearer token, every server function). Shares let other signed-in users open your files, so this is cross-user. → **W2.1**
- **A2 — No runtime input validation. [CONFIRMED]** `src/lib/trosmos/api.ts` defines 113 server functions; the 87 `.validator()` calls are compile-time casts (`(input: T) => input`). `zod` is installed and effectively unused. Every handler trusts client-supplied shapes, lengths, and counts. → **W2.3**
- **A3 — No database transactions. [CONFIRMED]** No `begin`/`transaction` anywhere in `src/lib/trosmos/*.ts`. In production the SQL layer is Neon over stateless HTTP (`neon(url).query`), so multi-step operations (move/copy/restore folder trees, bulk ops, zip import, version rotation, account delete) can half-apply. Quota enforcement (`enforceQuota` in `vfs.server.ts`) is check-then-act: parallel uploads can exceed the quota. → **W3.1**
- **A4 — AI rate limiting is ineffective and spend is uncapped. [CONFIRMED]** `rateBuckets` in `ai.server.ts` is an in-process `Map` (20 req/min/user): useless across serverless isolates and reset on every cold start. There is no daily/monthly token or cost cap, while `XAI_API_KEY` spends the owner's quota. → **W10.1**

### 2.2 High
- **A5 — Deploy-target drift; the PWA chrome is missing from the built Worker. [CONFIRMED]** `AGENTS.md`, `.grok/references/deploy-target.md`, `vercel.json`, and `server/middleware/grok-pwa.ts` all assume **Vercel + Nitro** (`serverDir: "./server"`). But `vite.config.ts` uses `@cloudflare/vite-plugin` and has **no nitro plugin**; `cloudflare.config.ts` defines worker `trosmos-os` (`nodejs_compat`); `package.json` has `"deploy": "cf deploy"`; `.cloudflare/output` was built by `@cloudflare/vite-plugin 2.0.3`. `nitro` sits unused in devDependencies. A grep of the built Worker bundle for `grok-pwa`, `createHeadInjector`, `renderWebManifest` finds **nothing**; the only manifest reference is the `<link rel="manifest" href="/__grok/manifest.webmanifest">` in the root head. So in the built output the dynamic manifest route, the `?install=1&platform=ios` Home Screen page, and the PWA/OG head injection are not wired. The tripwire tests in `scripts/grok-pwa-plugin.test.mjs` ("vite config keeps the nitro serverDir wiring") are not part of `npm test`, so nobody noticed. → **W1.1**
- **A6 — There is no light theme at all. [CONFIRMED]** `theme: "dark" | "light"` exists in `DEFAULT_SETTINGS` but is **never read** anywhere in `src`. No Settings control, no CSS. `html { color-scheme: dark }` is hard-coded; tokens in `@theme` are white-alpha values; **175** `white/NN` Tailwind utilities across **14** files, plus 23 `rgba()` and 7 raw hex values, hard-code a dark palette. Fonts load via a render-blocking Google Fonts `@import`; `<meta name="theme-color">` is fixed `#09090B`; there is no pre-paint theme script. → **W4**
- **A7 — No service worker. [CONFIRMED]** There is no `serviceWorker`/`sw.js` anywhere. The "PWA" is a manifest only: the app cannot load offline, so the IndexedDB mutation queue cannot help when it matters. The queue is used only by Files (rename, favorite), Notes (update), and Tasks (update). → **W11**
- **A8 — Single-route app. [CONFIRMED]** Routes are only `/`, `/login`, `/api/auth/$`. No deep links to apps, files, notes, settings, or shares. Share tokens are shown in a `window.prompt` and can be resolved only by a signed-in user; there is no share URL. → **W5.3, W2.6**
- **A9 — Dev data is volatile. [CONFIRMED]** `PGlite` is created with no `dataDir`; every dev-server restart wipes data and sessions. There is no seed/fixture script, so QA flows lose state. → **W1.8**
- **A10 — Atlas browser sandbox is weak. [CONFIRMED]** `<iframe sandbox="allow-scripts allow-same-origin">` on a user-typed URL, with no scheme/host validation and no load-failure detection. Same-origin or `blob:` targets defeat the sandbox. → **W2.2**
- **A11 — Background work only advances when a client asks. [CONFIRMED]** `drainJobs` and `fireDueReminders` run inside `bootOs` and enqueue calls; there is no worker or cron. `bootOs` runs `await platform.drainJobs(...)` on the **boot critical path**, so job execution adds boot latency. Reminders fire only while some tab is polling. → **W3.7, W3.8, W16.4**
- **A12 — AI is a single shot. [CONFIRMED]** One model call, up to 6 tool calls, one follow-up call. No streaming, no multi-step loop. History window 16 messages, 8 memories, `max_tokens` 1200. The model `"grok-4.5"` is hard-coded in four places while a user setting `aiModel` exists but is never read. After the user *confirms* a held tool call, `aiConfirmFn` runs it and the UI appends `Confirmed. {raw JSON}` to the chat; the model never sees the result, although the system prompt promises "After confirmation, you will receive the real result." → **W10**

### 2.3 Medium
- **A13 — Unused dependencies. [CONFIRMED]** Zero imports in `src` for: `@google/genai`, all `@radix-ui/*`, `cmdk`, `vaul`, `sonner`, `recharts`, `react-hook-form`, `@hookform/resolvers`, `@tanstack/react-table`, `react-day-picker`, `react-resizable-panels`, `class-variance-authority`, `clsx`, `tailwind-merge`, `tw-animate-css`. The UI is hand-built (even the command palette is hand-rolled; `cmdk` is unused). → **W1.2** (remove what you do not adopt) and **W4.15** (adopt the ones that give free accessibility).
- **A14 — Schema-drift catches. [CONFIRMED]** `bootOs` wraps reminders in `try { … } catch { /* reminder table columns may not exist until migrate */ }`; `listConversations` falls back to a query without `pinned`. These mask failed migrations. → **W3.3**
- **A15 — Dead multiplayer library. [CONFIRMED]** `src/lib/multiplayer/*` (579 lines) is imported by nothing and calls `/api/rtc`, a route that does not exist. → **W14.5**
- **A16 — Performance. [CONFIRMED]** All 23 apps are statically imported in `src/apps/host.tsx` (no `React.lazy`). The built client has `index-*.js` ≈ 466 KB and `routes-*.js` ≈ 189 KB (minified, before gzip) and **two near-identical stylesheets** (≈ 57.7 KB and ≈ 57.9 KB). Windows are positioned with `left/top/width/height` and `will-change: left, top, width, height` (layout on every drag frame). `Desktop.tsx` is 996 lines. → **W5.2, W16**
- **A17 — Thin tests. [CONFIRMED]** `npm test` runs 6 files (≈ 1,235 lines), of which only ≈ 176 lines (core, terminal, upgrade) cover Trosmos logic. Nothing tests VFS, sharing, jobs, recurrence, conflicts, AI tool gating, or per-user authorization. `tsconfig.json` has only `strict: true`. → **W17**
- **A18 — Weak utility apps. [CONFIRMED]** 15 apps live in 743 lines (`Utilities.tsx`). `ClockApp` drives timers with chained `setTimeout`/`setInterval(1000)` increments (drift; the stopwatch counts ticks, not elapsed time) and has no alarms. Atlas has no tabs/history. The Editor is a `<textarea>` with a highlighted overlay, 6 languages. → **W7, W9**
- **A19 — Storage model. [CONFIRMED]** File bytes live in Postgres `text` columns (base64 for binary, +33%). Limits: 1.5 MB per file, 50 MB per user, 4,000 files, 20 versions. Real, but too small for photos, audio, video. → **W3.9**
- **A20 — Version strings are scattered. [CONFIRMED]** `OS_VERSION` exists in `core.ts`, but `__root.tsx` hard-codes `"Trosmos OS 5.1.0"` and every catalog entry hard-codes `version: "5.1"`. → **W18**
- **A21 — Unverified spots to settle in Phase 0. [VERIFY]** (a) Which 2 of the 113 server functions lack `authMiddleware` (111 have it) and why. (b) Why two near-identical CSS bundles are emitted. (c) Whether the real deploy pipeline installs with `--omit=dev` (`vercel.json` says so) while `vite`, `@vitejs/plugin-react`, `@cloudflare/vite-plugin`, `wrangler`, `cf`, and `nitro` sit in `devDependencies`. (d) Whether any edge layer adds security headers (nothing in the repo does).

### 2.4 Strengths to preserve (do not regress these)
Capability-scoped app catalog (`capabilities`, `offline`, `singleton`, size hints) · confirmation-gated AI tools with an invocation log · idempotent IndexedDB mutation queue with idempotency keys · audit log · versioned VFS with trash and a conflict policy · additive migration runner with an upgrade test · `authMiddleware` on 111/113 server functions plus the `check:auth` invariant · shell parser with tests · reduce-motion and skip-link patterns · `OS_VERSION` as a single source (extend it) · Mission Control, window snapping, desktop grid, mobile single-window mode.

---

## 3. DECISION REGISTER (defaults — override only with evidence, recorded in `docs/PROGRESS.md`)

Decisions are made here so you do not dither. Each can be overturned if Phase 0 finds a fact that invalidates it.

- **D1 · Runtime.** Treat **Cloudflare Workers** as the production runtime (it is what `vite.config.ts`, `cloudflare.config.ts`, and the built output say). Keep code runtime-neutral (Web APIs, no Node-only APIs at import time). Do not rip out Vercel remnants blindly; resolve per **W1.1/W1.2** with evidence.
- **D2 · Editor engine.** **CodeMirror 6** (modular, accessible, mobile-capable, tree-shakeable), language packs lazy-loaded per file type. No Monaco.
- **D3 · Validation.** **zod 4** schemas at every boundary, shared between client and server, in `src/lib/trosmos/schemas/`. One `defineFn` helper wraps `createServerFn` + `authMiddleware` + schema + error mapping.
- **D4 · Transactions.** A `withTx` helper in a **new** module. PGlite → its native transaction. Neon → choose in Phase 0 by reading the installed `@neondatabase/serverless` docs: HTTP `transaction([...])` for fixed batches, `Pool`/`Client` over WebSocket for interactive transactions (WebSocket is available on Workers). Repositories take an `Sql`/`Tx` argument; only the API layer calls `getSql()` (this also makes them testable).
- **D5 · File storage.** `BlobStore` interface. Default implementation: content-addressed Postgres `bytea` chunks (`vfs_blobs`), refcounted, with ranged reads. An R2 adapter only if a binding is actually configurable in `cloudflare.config.ts`. Do not require infrastructure the deploy cannot provide.
- **D6 · Realtime.** Baseline is **ETag/cursor delta polling** with visibility-aware adaptive intervals. SSE only for the AI stream and as progressive enhancement. No WebSocket/Durable Object dependency unless the deploy config provides it. Real-time co-editing (W14.3) rides the same mechanism, behind a feasibility spike.
- **D7 · Theming.** CSS custom properties + a `data-theme` attribute on `<html>`, server-rendered from a cookie to prevent flash. Themes are **data** (JSON, versioned, importable/exportable). Components consume only semantic tokens.
- **D8 · UI primitives.** Adopt the already-installed **Radix** primitives, `cmdk`, `sonner`, `vaul`, `react-resizable-panels`, `recharts`, `react-day-picker`, `react-hook-form`, `clsx`/`cva`/`tailwind-merge`. Remove anything you do not use. Add `@tanstack/react-virtual` for virtualization.
- **D9 · Search.** Postgres full-text search (`tsvector` + GIN) first. No vector database. Embeddings only if the provider offers an endpoint and the budget allows (deferred).
- **D10 · AI.** Provider behind an `AiProvider` interface; streaming over SSE; bounded agent loop; risk-tiered tools; hard per-user and global budgets; all untrusted content treated as data.
- **D11 · PWA.** A small hand-written service worker. The web manifest is **platform-generated** (`grok-pwa-shared.mjs`); do not fork it. Manifest-level features (share target, file handlers, shortcuts) are recorded as limitations unless an extension hook exists.
- **D12 · Tests.** Keep `node:test` with `--experimental-strip-types`. Modules under test use **relative imports** (that runner has no `@/` alias and no `import.meta.glob`) and receive their database through arguments. Integration tests run on a fresh PGlite with migrations applied by `scripts/migration-plan.mjs`.

---

## 4. WORKING METHOD (how to stay correct and resumable)

### 4.1 The ledger: `docs/PROGRESS.md`
Create it in Phase 0. It is your memory across hibernate/revive and context resets. **Read it first on every turn.** Keep it short and current:
```
## Now        phase, task IDs in progress, what's half-done and where
## Done       task IDs with one-line evidence (test name or screenshot filename)
## Decisions  D-numbers overridden, with the fact that justified it
## Unverified assumptions that could not be tested in the sandbox
## Blocked    what, why, and the safe default you chose
## Next       the next 5 concrete steps
```

### 4.2 Slices
- Work in **vertical slices** that leave the app rendering and every gate green. A slice is one coherent unit (a task ID, or part of one). Prefer a strangler approach for big refactors: new module → migrate callers → delete old. Never leave two half-migrated code paths.
- Risky or large features ship behind a typed flag in `src/lib/flags.ts` (env default + per-user override) until their tests and QA pass.
- Per slice: typecheck, lint, tests, build, smoke (desktop + mobile), screenshots inspected, ledger updated.
- Never end a turn with the dev server down or the preview blank.

### 4.3 Evidence rule
Every claim in a report must point to evidence: a test name, a screenshot under `/workspace/screenshots/`, a command result. "I believe it works" is not evidence.

### 4.4 Engineering standards
- TypeScript: no `any`, no unexplained `as` or `!`, `unknown` in catches then narrow. Tighten `tsconfig` incrementally (`noUncheckedIndexedAccess`, `noImplicitOverride`, `noFallthroughCasesInSwitch`, `useUnknownInCatchVariables`).
- Boundaries validate (zod); interiors trust their types. Pure logic is separate from I/O. Dependency direction: `api → service → repo → db`, enforced by an ESLint `no-restricted-imports` rule.
- No module over ~400 lines without a written reason. Named exports. TSDoc on exported functions.
- React: data fetching via TanStack Query, not effects; stable keys; memoize only when measured; error boundary per window; Suspense boundary per lazy app.
- CSS: tokens only (enforced by `scripts/check-colors.mjs`, §W4.3). No `!important` except the existing reduce-motion kill switch.
- Errors: typed `TrosmosError` with `status`, `code`, `userMessage`, `retryable`. Never leak SQL, stack traces, or other users' ids. No silent `catch {}`: if you truly must swallow, log at `debug` with a comment saying why.
- Logging: structured JSON with a request id. Never log tokens, share tokens, passwords, file contents, or AI message bodies.
- New dependencies: justify in `docs/DEPENDENCIES.md` (purpose, size cost, license, alternative considered).

### 4.4.1 Banned patterns
`setTimeout` used as fake progress · hard-coded sample data · `Math.random()` for ids or tokens (use `crypto.randomUUID`/`getRandomValues`) · `eval`/`new Function` · unsanitized `dangerouslySetInnerHTML` · `window.prompt/alert/confirm` for product flows · `localStorage` as the source of truth for account data · raw colors in components · `catch {}` · client-sent user ids · identity validators · module-level mutable server state used for correctness (rate limits, locks, quotas) · `// TODO` in a user-reachable path.

### 4.5 Parallelization plan (only after the Phase 1 contract exists)
Phase 1 produces the shared contract: schemas, error model, `withTx`, `defineFn`, token system, UI primitives, module layout, i18n scaffold. After that, surfaces are independent and may run in parallel: **Files · Editor+Notes · Tasks+Calendar · Terminal · Media+Utilities · AI · Shell/Windows**. Serialize edits to shared hot files (`catalog.ts`, `store.ts`, `api.ts` index, `styles`) through one integrator. Re-run the full gate set after merging.

---
