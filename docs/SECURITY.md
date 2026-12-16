# Security

Trosmos stores real notes, files, tasks and a chat history. The model is simple
and enforced in one place: **one account owns every row, and the account comes
from the verified session**. Nothing takes a user id from the client.

## Identity

Better Auth provides the session. Three ways a caller can be signed in, all
resolved server-side:

| Context | How the session arrives |
| --- | --- |
| Deployed (Vercel) | `__Host-` session cookie, same-origin. |
| Live preview (partitioned iframe) | Bearer token forwarded by `authMiddleware`'s client hook. |
| Platform gate (Grok viewer) | A gate-signed identity token, exchanged for a session — no sign-in screen. |

`requireUserId()` returns the verified id or throws `UnauthorizedError`. There is
no "trusted" fallback on the auth-on path; the dev user exists only for the
auth-off template default, which this app does not ship.

## The chokepoint

Every server function is wrapped in `authMiddleware`, which does two things
before a handler runs:

1. **`assertSameSiteRequest()`** (`.server.ts`, Fetch Metadata). Apps on the
   platform's shared domain are *same-site but mutually untrusted*, and a
   `SameSite=Lax` cookie **is** sent on same-site subrequests. Without this a
   malicious sibling could script a fetch to this app and ride the cookie. Only
   same-origin, non-browser, and top-level GET navigations are allowed; every
   scripted cross-site or sibling request is rejected with 403.
2. **`requireUserId(context.bearerToken)`** — resolves and verifies the session,
   then hands `userId` to the handler.

`npm run check:auth` compares the dev server's resolved auth flag with the next
build's, so a bundle that silently switches sign-in off cannot ship.

## Ownership

- Every query filters on `user_id`; updates and deletes include it in the
  `where` clause, so a guessed id from another account is a no-op, not a leak.
- IDs are generated server-side (`uid(prefix)`) and never derived from input.
- Cross-row integrity is checked in application code: moving a file verifies both
  rows belong to the caller; sharing verifies the source path.
- Share links are **read-only**, single-path, optionally expiring, and revocable;
  the token is a random secret, not a path guess.

## Destructive actions

| Action | Guard |
| --- | --- |
| Delete a file | Trash flag first; permanent delete is a separate call. |
| Delete a workspace | Confirmation in the UI; the active workspace is switched first. |
| Delete the account | Requires the literal confirmation string, then cascades. |
| Clear all data | Explicit panel in Settings → Storage, with a typed confirmation. |
| Copilot writes | Confirmation-gated by default (`aiConfirmMutations`). |

## Session lock (PIN)

The lock screen is a **convenience lock**, not a security boundary: it hides the
desktop from someone at your unlocked machine. The PIN is stored as a salted
SHA-256 digest (`lockPinHash`) and compared in the client, which means a person
with devtools can read the digest — and, more importantly, the session cookie is
still valid underneath. Use sign-out for a real end of session. The Settings →
Security panel says this in plain language.

## Content and uploads

- **Size caps** per upload request plus a per-account quota checked before write.
- **Path normalisation** (`/Home/Documents/x.md`), with system paths protected and
  names sanitised before they reach SQL.
- **ZIP import** bounds entry count and total uncompressed size, and skips path
  traversal (`../`) entries.
- **Search** returns a bounded result set rather than the whole tree.

## Embedded content

| Surface | Treatment |
| --- | --- |
| Atlas (web browser app) | Only `http(s)` URLs; same-origin URLs are **refused** (a same-origin frame could reach the session). The frame is sandboxed with `allow-scripts allow-forms allow-popups` and no `allow-same-origin`. |
| Viewer / Media | Object URLs created from the user's own files, revoked on unmount, `referrerPolicy="no-referrer"`. |
| Shared documents | Rendered as text/SVG through the app's own renderer, not as raw HTML. |

## Server-side secrets

- `XAI_API_KEY` is read only on the server. It never reaches the browser; the
  copilot degrades to an explicit "unavailable" message when it is missing.
- `DATABASE_URL` and Better Auth secrets are injected by the platform at deploy
  time. There is no `.env` file in the repository.
- Requests are user-initiated and token usage is capped per turn.

## Response headers

The Nitro build sets, for every route:

```
x-content-type-options: nosniff
referrer-policy: strict-origin-when-cross-origin
permissions-policy: camera=(), microphone=(), geolocation=(), payment=()
x-dns-prefetch-control: off
cache-control: public, max-age=31536000, immutable   (only /assets/**)
```

`X-Frame-Options` / `frame-ancestors` are deliberately **not** set: Trosmos is
designed to be embedded by the platform's preview frame.

## Audit trail

`audit_logs` records security-relevant events per account, and
`ai_tool_invocations` records every copilot tool call with its arguments and
outcome (`executed`, `pending_confirmation`, `denied`, `error`). Settings →
Account exposes the recent activity; Settings → Storage exports everything.

## Reporting

Found a hole? Open an issue with the steps and the affected surface. Do not
include another user's data in the report.
