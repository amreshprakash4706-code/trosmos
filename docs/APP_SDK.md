# App SDK

Every Trosmos app is a React component mounted inside a window. There is no
plugin runtime and no separate bundling step: an app is a file in `src/apps`,
one entry in the catalog, and one line in the host switch. The shell handles
positioning, persistence, focus, keyboard, mobile layout, search, the launcher
and the dock for you.

## Anatomy of an app

```
src/apps/Mynotes.tsx      the component
src/lib/trosmos/catalog.ts one AppDef entry
src/apps/host.tsx         one `case` in the switch
```

### 1. The component

```tsx
export function MyApp({ payload }: { payload?: { path?: string } }) {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    void listItemsFn().then((raw) => setItems(decode<Item[]>(raw)));
  }, []);

  return <div className="flex h-full min-h-0 flex-col">{/* … */}</div>;
}
```

Rules that keep an app feeling native:

- **Fill the window.** `h-full min-h-0` on the root, `flex-1 min-h-0` on the
  scrolling region. Do not set a fixed height.
- **Use tokens, not colours.** `bg-surface-1`, `text-fg`, `text-muted`,
  `border-line`, `text-accent`. No `bg-white/10` or raw hex — see
  [`THEMING.md`](THEMING.md).
- **Persist through server functions**, never by holding the only copy in state.
  Optimistic local state is fine as long as the write follows immediately.
- **Handle the empty case.** An app opened with no data shows a one-line
  explanation and the action that creates data — never a blank panel.
- **Respect the payload.** `payload.path` / `noteId` / `taskId` / `eventId` is
  how other apps (and the copilot) deep-link into yours.

### 2. The catalog entry

```ts
{
  id: "mynotes",
  name: "My Notes",
  description: "One line shown in the launcher and search.",
  category: "Productivity",        // System | Productivity | Utilities | Media | Developer | Internet
  icon: "sticky-note",             // key in src/os/icons.tsx
  version: "6.0",
  singleton: true,                 // reopening focuses the existing window
  defaultSize: { w: 720, h: 520 },
  minSize: { w: 360, h: 280 },
  capabilities: ["vfs:read"],      // what the copilot may assume it can do
  dock: false,                     // pin to the dock by default
  keywords: ["notes", "memo"],     // search aliases
  offline: "partial",              // full | partial | online
}
```

The catalog is the single source of truth: the launcher, dock, App Library,
`Ctrl/Cmd+K`, desktop icons and the mobile app grid all read from it. Adding an
entry is enough for an app to be discoverable.

`offline` is a promise, not a label: `full` apps keep working with no network,
`partial` apps queue their writes (see the offline queue below), and `online`
apps need the network and say so.

### 3. The host switch

```tsx
case "mynotes":
  return <MyApp payload={payload} />;
```

`AppHost` also renders the window title bar contents fallback and the error
boundary per app, so a crash inside one app does not take down the desktop.

## Window API

Apps receive no window handle and should not need one. Available through the
shared store (`useOs`) when an app genuinely must drive the shell:

| Call | Effect |
| --- | --- |
| `openApp(appId, payload?, forceNew?)` | Open or focus a window, optionally with a payload or a second instance. |
| `close(id)` | Close a window. |
| `closeAll()` | Close everything (keeps the session). |
| `focus(id)`, `minimize(id)`, `toggleMax(id)` | Drive window state from inside an app. |
| `hydrateWorkspace(id)` | Switch workspace (the shell persists and reloads layout). |
| `pushToast({ title, body, kind })` | Show a shell message above the dock. |

`pushToast` is the sanctioned way to report a background result ("3 changes
could not sync") without a modal. Messages dismiss themselves after six seconds
and the stack is capped at four, so an app cannot flood the shell.

Scripting from the console or an automation uses the same surface:
`window.trosmos.getState().openApp("notes")`.

## Server functions

The client surface is `src/lib/trosmos/api.ts`: 112 `createServerFn`
declarations, each wrapped in `authMiddleware` and each returning JSON that the
caller decodes with `decode<T>`.

```ts
export const listItemsFn = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(({ context }) =>
    withUser(context, (userId) => import("./platform.server").then((m) => m.listItems(userId))),
  );
```

To add one:

1. Write the domain function in a `*.server.ts` module. It takes `userId` first
   and filters by it in every query.
2. Add the `createServerFn` wrapper in `api.ts` with `authMiddleware`.
3. Call it from the app and `decode` the result.

Never accept a user id, an owner id, or a share token from the client and trust
it. See [`SECURITY.md`](SECURITY.md).

## The offline queue

Writes that can happen while offline call `enqueueLocal(op, payload)` from
`lib/trosmos/offline.ts` instead of the server function. The record is stored in
IndexedDB with an idempotency key, the menu bar shows how many are queued, and
the flush on reconnect replays them through `applyMutationFn`, which records each
key in the `mutations` table so a replay cannot double-apply.

Supported ops are listed in `applyMutation`; a new op needs a branch there (and,
if it is not already idempotent, a guard in the domain function).

## Adding an app to search and the copilot

- Search: nothing to do — `searchApps` reads the catalog, and `Ctrl/Cmd+K` also
  indexes files, notes, tasks and events through `searchEverything`.
- Copilot: add read/write tools in `ai.server.ts`; see
  [`AI_TOOLS.md`](AI_TOOLS.md).

## Testing an app

```bash
npm run typecheck     # the whole tree, including the new component
npm test              # unit tests for pure logic
npm run lint          # tokens, hook rules, a11y
npm run build         # the production bundle
```

Then open it in the app and check the two viewports that matter: a wide desktop
window and a 390×844 phone, where the window becomes full-screen.
