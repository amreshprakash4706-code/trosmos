# Platform touchpoints

Smallest-additive-edit log for pre-wired platform files (masterpiece
prompt §1.1). Everything else lives in new modules.

## 2026-12-15 — `scripts/with-app-env.mjs` (extension order)

`resolveSpawn` tried the extensionless npm shim (`node_modules/.bin/vite`,
a POSIX shell script) before `.cmd`, so `npm run dev` died with
`spawn ...\.bin\vite ENOENT` on Windows. Reordered the win32 extension
probe to `.exe`, `.cmd`, `.bat`, `.com`, `""`. POSIX path unchanged.
No existing test covered the order (`with-app-env.test.mjs` has no
`resolveSpawn` cases); `npm test` stayed green.

## 2026-12-15 — `src/lib/db.ts` (persistent PGlite directory)

PGlite is now constructed with a `dataDir` (`.trosmos-pgdata`, override
via `TROSMOS_PGLITE_DIR`, `"memory"` for throwaway) so dev data survives
restarts (W1.8/A9). The Neon production branch is untouched; the PGlite
branch only runs when `DATABASE_URL` is unset. No other behavior change.

## 2026-12-15 — `src/lib/auth/server.ts` (preview-port trusted origins)

Added loopback `:8081` origins to `LOCAL_DEV_ORIGINS`. The built-output
preview (`preview:restart`, 127.0.0.1:8081) previously failed email
sign-up with Better Auth's "Invalid origin" (403), because only `:8080`
loopback origins were trusted. Additive list entries only; production
explicit-base-URL behavior unchanged apart from the same loopback
entries the `:8080` set already established. Verified by rebuilt-app
browser QA (sign-up → desktop → deep links).

## Not touched

`public/__grok/**`, `server/**`, `scripts/grok-pwa-*`, `.grok/**`,
`src/lib/auth/*`, `vite.config.ts` port contracts, `PreviewHostBridge`,
branding injector.
