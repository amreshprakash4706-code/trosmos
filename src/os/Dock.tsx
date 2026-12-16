import { APP_BY_ID, APP_CATALOG } from "@/lib/trosmos/catalog";
import { formatShortcut } from "@/lib/trosmos/shortcuts";
import { useOs } from "./store";
import { AppGlyph } from "./icons";
import { TrosmosMark } from "./Logo";

/**
 * The dock. Shows pinned apps plus any running app, with running indicators and
 * a real context menu (open / new window / pin / close). Position follows the
 * `dockPosition` setting: a floating bar at the bottom or a rail on the left.
 */
export function Dock() {
  const windows = useOs((s) => s.windows);
  const dockApps = useOs((s) => s.dockApps);
  const settings = useOs((s) => s.settings);
  const startOpen = useOs((s) => s.startOpen);
  const position = settings.dockPosition;
  const running = Array.from(new Set(windows.map((w) => w.appId)));
  const ids = Array.from(new Set([...dockApps, ...running])).filter((id) => APP_BY_ID[id]);
  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  const openContext = (appId: string, x: number, y: number) => {
    const s = useOs.getState();
    const pinned = s.dockApps.includes(appId);
    s.setContext({
      x,
      y,
      items: [
        { label: "Open", action: "open" },
        { label: "New window", action: "new" },
        { label: "Show all windows", action: "show" },
        { label: pinned ? "Remove from dock" : "Keep in dock", action: "pin" },
        { label: "Close all windows", action: "close", danger: true },
      ],
      onAction: (action) => {
        const live = useOs.getState();
        if (action === "open") live.openApp(appId);
        if (action === "new") live.openApp(appId, undefined, true);
        if (action === "show") {
          const wins = live.windows.filter((w) => w.appId === appId);
          if (wins.length) live.focus(wins[wins.length - 1].id);
          else live.openApp(appId);
        }
        if (action === "pin") {
          live.setDock(pinned ? live.dockApps.filter((id) => id !== appId) : [...live.dockApps, appId]);
        }
        if (action === "close") {
          live.windows.filter((w) => w.appId === appId).forEach((w) => live.close(w.id));
        }
      },
    });
  };

  return (
    <nav
      aria-label="Dock"
      className={`glass-strong absolute z-[60] hidden items-end gap-1 rounded-2xl px-2 py-1.5 shadow-xl md:flex ${
        position === "left"
          ? "left-2 top-1/2 -translate-y-1/2 flex-col"
          : "bottom-2.5 left-1/2 -translate-x-1/2"
      } ${settings.compactDock ? "scale-90" : ""}`}
      style={{ transformOrigin: position === "left" ? "left center" : "bottom center" }}
    >
      <button
        type="button"
        aria-label="Open app launcher"
        aria-expanded={startOpen}
        className="dock-icon grid size-11 place-items-center rounded-xl bg-surface-2 hover:bg-surface-3"
        onClick={(e) => {
          e.stopPropagation();
          useOs.getState().setStart(!startOpen);
        }}
        title={`Launcher (${formatShortcut("Mod+Space", isMac)})`}
      >
        <TrosmosMark size={19} />
      </button>
      <span className="mx-0.5 h-8 w-px self-center bg-[var(--border)]" aria-hidden />
      {ids.map((id) => {
        const def = APP_BY_ID[id];
        const open = windows.some((w) => w.appId === id && !w.minimized);
        const min = windows.some((w) => w.appId === id && w.minimized);
        const count = windows.filter((w) => w.appId === id).length;
        const pinned = dockApps.includes(id);
        return (
          <button
            key={id}
            type="button"
            aria-label={`${def.name}${open ? " (running)" : ""}`}
            title={`${def.name}${count > 1 ? ` · ${count} windows` : ""}`}
            className={`dock-icon relative grid size-11 place-items-center rounded-xl hover:bg-surface-2 ${
              settings.dockMagnify ? "dock-magnify" : ""
            } ${open ? "" : "opacity-85"}`}
            onClick={() => useOs.getState().openApp(id)}
            onContextMenu={(e) => {
              e.preventDefault();
              openContext(id, e.clientX, e.clientY);
            }}
          >
            <AppGlyph id={id} icon={def.icon} size={18} />
            <span
              aria-hidden
              className={`absolute -bottom-1.5 h-1 w-1 rounded-full ${open ? "bg-fg" : min ? "bg-fg/40" : pinned ? "bg-transparent" : "bg-transparent"}`}
            />
            {count > 1 ? (
              <span className="absolute -right-0.5 -top-0.5 rounded-full bg-[var(--accent)] px-1 text-[9px] font-semibold leading-3 text-[var(--accent-fg)]">
                {count}
              </span>
            ) : null}
          </button>
        );
      })}
      <span className="mx-0.5 h-8 w-px self-center bg-[var(--border)]" aria-hidden />
      <button
        type="button"
        aria-label="Empty Trash"
        title="Trash — opens Files"
        className="dock-icon grid size-11 place-items-center rounded-xl text-muted opacity-80 hover:bg-surface-2 hover:opacity-100"
        onClick={() => useOs.getState().openApp("files", { path: "/Trash" })}
      >
        <TrashGlyph />
      </button>
    </nav>
  );
}

function TrashGlyph() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 11v6M14 11v6" strokeLinecap="round" />
    </svg>
  );
}

export function DockSpacer() {
  return <span aria-hidden className="h-[68px]" />;
}

export function appCatalogCount() {
  return APP_CATALOG.length;
}
