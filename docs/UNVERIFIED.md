# Unverified / limitations (honesty ledger)

Per masterpiece prompt §0.3: things that could not be exercised in this
workspace are recorded here instead of claimed.

## Not exercised in this workspace

- **Production runtimes.** No Neon `DATABASE_URL`, Cloudflare, or
  Vercel credentials here. Migration `0004_ai_limits.sql` and the
  PGlite `dataDir` change are code-reviewed and run under local
  PGlite/dev, but the deployed Worker/Vercel build was not run against
  real Neon. Run `npm run build` + `npm run preview:restart` smoke and
  a fresh-DB + upgrade migration pass before shipping.
- **xAI API.** No `XAI_API_KEY` in this workspace, so AI chat was not
  driven end-to-end. The budget/model/confirmation changes are covered
  by typecheck + logic tests only; the provider call shape is unchanged.
- **Real second-user share flow** needs a browser session — the
  `/share/$token` route is verified signed-out (sign-in screen) and by
  code inspection for the signed-in path; drive the full flow in QA.

## Known limitations of the current slice

- **Validation is a strangler, not complete.** ~26 server functions
  still use identity validators: workspace CRUD/layouts, note update,
  todo/calendar bulk + recurrence ops, notifications actions, backup/
  restore payload, offline-queue enqueue, shell history/aliases,
  window-layout save, app-enable, tag file listing. High-risk surfaces
  (files, bulk, shares, AI, shell, settings, account delete) are done.
- **PDF in a fully sandboxed iframe** (`sandbox=""`) — if a browser
  declines to render the plugin PDF there, the Viewer/Share pages
  always offer Download as the fallback path.
- **Service worker caches the shell only.** Offline reload shows the
  app shell/sign-in; live workspace data still needs the server
  (per-app IndexedDB queues cover some offline edits). The worker
  intentionally never caches API/server-function responses.
- **AI confirmation loop:** the confirmed result is persisted as a
  readable conversation message and returned to the client, but the
  model does not yet receive a follow-up turn with the result
  (streaming + agent loop is the next AI slice).
- **No transactions yet (A3)** except the existing per-migration
  runner transactions. Multi-step VFS ops can still half-apply on
  Neon; tracked as the next backend slice.
- **Share links require sign-in.** There is no anonymous public viewer;
  a token alone never serves file data. Public shares with expiry/
  password/rate-limiting remain future work (W2.6 remainder).
