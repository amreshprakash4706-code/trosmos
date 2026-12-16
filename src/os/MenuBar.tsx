import { useEffect, useRef, useState } from "react";
import { Bell, Layers, Search, Wifi, WifiOff, CheckCheck } from "lucide-react";
import { UserButton } from "@/lib/auth/gates";

import { APP_BY_ID } from "@/lib/trosmos/catalog";
import { patchSettings } from "./settings-sync";
import { formatClock } from "@/lib/trosmos/core";
import { formatShortcut } from "@/lib/trosmos/shortcuts";
import { useOs } from "./store";
import { AppGlyph } from "./icons";
import { TrosmosMark } from "./Logo";

type MenuItem = { label: string; shortcut?: string; action?: () => void; danger?: boolean; divider?: boolean };

export function MenuBar({
  now,
  unread,
  onStart,
  onNotifications,
  onPalette,
  onMission,
}: {
  now: Date;
  unread: number;
  onStart: () => void;
  onNotifications: () => void;
  onPalette: () => void;
  onMission: () => void;
}) {

  const windows = useOs((s) => s.windows);
  const focusedId = useOs((s) => s.focusedId);
  const startOpen = useOs((s) => s.startOpen);
  const online = useOs((s) => s.online);
  const syncPending = useOs((s) => s.syncPending);
  const settings = useOs((s) => s.settings);
  const focused = windows.find((w) => w.id === focusedId) ?? null;
  const app = focused ? APP_BY_ID[focused.appId] : null;
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const barRef = useRef<HTMLElement | null>(null);
  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e: PointerEvent) => {
      if (barRef.current?.contains(e.target as Node)) return;
      setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  const s = () => useOs.getState();
  const menus: Array<{ id: string; items: MenuItem[] }> = [
    {
      id: "File",
      items: [
        { label: app ? `New ${app.name} window` : "Open Files", shortcut: formatShortcut("Mod+Shift+E", isMac), action: () => s().openApp(app?.id ?? "files", undefined, true) },
        { label: "Open Terminal", shortcut: formatShortcut("Mod+`", isMac), action: () => s().openApp("terminal") },
        { divider: true, label: "" },
        { label: "Close window", shortcut: formatShortcut("Mod+W", isMac), action: () => s().closeFocused(), danger: true },
      ],
    },
    {
      id: "Edit",
      items: [
        { label: "Search everythingâ€¦", shortcut: formatShortcut("Mod+K", isMac), action: onPalette },
        { label: focused ? `Copy path` : "Copy workspace", action: async () => { await navigator.clipboard?.writeText(focused?.payload?.path ?? s().cwd); } },
      ],
    },
    {
      id: "View",
      items: [
        { label: "Mission Control", shortcut: formatShortcut("Mod+Up", isMac), action: onMission },
        { label: "Snap left", shortcut: formatShortcut("Mod+Left", isMac), action: () => s().tile("left") },
        { label: "Snap right", shortcut: formatShortcut("Mod+Right", isMac), action: () => s().tile("right") },
        { label: "Tile all windows", shortcut: formatShortcut("Mod+Alt+T", isMac), action: () => s().tile("quad") },
        { divider: true, label: "" },
        {
          label: settings.showWidgets ? "Hide desktop widgets" : "Show desktop widgets",
          action: () => {
            patchSettings({ showWidgets: !s().settings.showWidgets });
          },
        },
        { label: "Appearanceâ€¦", action: () => s().openApp("settings") },
      ],
    },
    {
      id: "Window",
      items: [
        { label: "Minimize", shortcut: formatShortcut("Mod+M", isMac), action: () => focused && s().minimize(focused.id) },
        { label: "Zoom", action: () => focused && s().toggleMax(focused.id) },
        { label: "Cycle windows", shortcut: formatShortcut("Mod+Tab", isMac), action: () => s().cycle() },
        { divider: true, label: "" },
        { label: "Close all windows", action: () => s().closeAll(), danger: true },
      ],
    },
    {
      id: "Help",
      items: [
        { label: "Help & shortcuts", action: () => s().openApp("help") },
        { label: "What's new in 6.0", action: () => s().openApp("help", { noteId: "whats-new" }) },
      ],
    },
  ];

  const time = formatClock(now, settings.clockFormat);
  const date = now.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" });

  return (
    <header
      ref={barRef}
      className="glass-strong relative z-50 flex h-9 shrink-0 items-center justify-between border-x-0 border-t-0 px-2 text-xs"
      role="menubar"
      aria-label="System menu bar"
    >
      <div className="flex min-w-0 items-center gap-1">
        <button
          type="button"
          aria-expanded={startOpen}
          aria-haspopup="dialog"
          onClick={onStart}
          className="flex items-center gap-1.5 rounded-lg px-1.5 py-1 font-display text-[13px] font-semibold hover:bg-surface-2"
        >
          <TrosmosMark size={15} />
          <span className="hidden sm:inline">Trosmos</span>
        </button>

        {app ? (
          <span className="hidden min-w-0 items-center gap-1.5 rounded-lg px-1.5 py-1 text-muted md:flex">
            <AppGlyph id={focused!.appId} icon={app.icon} size={10} />
            <span className="max-w-36 truncate">{app.name}</span>
          </span>
        ) : (
          <span className="hidden px-1.5 text-faint sm:inline">Desktop</span>
        )}

        <nav className="hidden items-center md:flex" aria-label="Application menus">
          {menus.map((menu) => (
            <div key={menu.id} className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={openMenu === menu.id}
                onClick={() => setOpenMenu(openMenu === menu.id ? null : menu.id)}
                onPointerEnter={() => openMenu && setOpenMenu(menu.id)}
                className={`rounded-md px-2 py-1 hover:bg-surface-2 ${openMenu === menu.id ? "bg-surface-2" : "text-muted"}`}
              >
                {menu.id}
              </button>
              {openMenu === menu.id ? (
                <ul
                  role="menu"
                  className="glass-strong animate-rise absolute left-0 top-7 z-[95] min-w-56 rounded-xl py-1 text-[13px] shadow-xl"
                >
                  {menu.items.map((item, i) =>
                    item.divider ? (
                      <li key={`d${i}`} role="separator" className="my-1 h-px bg-[var(--border)]" />
                    ) : (
                      <li key={item.label} role="none">
                        <button
                          role="menuitem"
                          type="button"
                          className={`flex w-full items-center justify-between gap-6 px-3 py-1.5 text-left hover:bg-surface-2 ${item.danger ? "text-danger" : ""}`}
                          onClick={() => {
                            setOpenMenu(null);
                            item.action?.();
                          }}
                        >
                          <span>{item.label}</span>
                          {item.shortcut ? <kbd className="text-[10px] text-faint">{item.shortcut}</kbd> : null}
                        </button>
                      </li>
                    ),
                  )}
                </ul>
              ) : null}
            </div>
          ))}
        </nav>
      </div>

      <div className="flex shrink-0 items-center gap-0.5">
        <span className="mr-1 hidden items-center gap-1 text-faint xl:flex" title={online ? "Connected" : "Offline â€” changes queue locally"}>
          {online ? <Wifi size={12} aria-label="Online" /> : <WifiOff size={12} className="text-warning" aria-label="Offline" />}
          {!online && syncPending > 0 ? (
            <span className="text-warning">{syncPending} queued</span>
          ) : unread ? (
            <span className="text-muted">{unread} new</span>
          ) : (
            <span>Synced</span>
          )}
        </span>
        <IconButton label="Search and commands" onClick={onPalette}>
          <Search size={14} />
        </IconButton>
        <IconButton label={`Notifications${unread ? `, ${unread} unread` : ""}`} onClick={onNotifications} badge={unread}>
          <Bell size={14} />
        </IconButton>
        <IconButton label="Mission Control" onClick={onMission}>
          <Layers size={14} />
        </IconButton>
        <div className="mx-1 hidden items-center gap-1.5 rounded-lg px-1.5 py-0.5 tabular-nums sm:flex">
          <span className="text-faint">{date}</span>
          <span>{time}</span>
        </div>
        <div className="ml-0.5 hidden scale-90 sm:block">
          <UserButton />
        </div>
      </div>
    </header>
  );
}

function IconButton({
  label,
  onClick,
  badge,
  children,
}: {
  label: string;
  onClick: () => void;
  badge?: number;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="relative grid size-7 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg"
    >
      {children}
      {badge ? (
        <span className="absolute -right-0.5 -top-0.5 grid min-w-3.5 place-items-center rounded-full bg-[var(--danger-base)] px-1 text-[9px] font-semibold leading-3.5 text-white">
          {badge > 9 ? "9+" : badge}
        </span>
      ) : null}
    </button>
  );
}

export function AllReadHint() {
  return <CheckCheck size={12} />;
}
