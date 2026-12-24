import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Layers } from "lucide-react";
import {
  applyMutationFn,
  bootOs,
  createFileFn,
  decode,
  isStaticSPA,
  asArray,
  safeArray,
  loadDesktopFn,
  loadLayoutFn,
  saveDesktopFn,
  saveLayoutFn,
  switchWorkspaceFn,
  workspacesFn,
} from "@/lib/trosmos/api";
import { APP_BY_ID } from "@/lib/trosmos/catalog";
import { flushQueue, listQueued } from "@/lib/trosmos/offline";
import { matchShortcut } from "@/lib/trosmos/shortcuts";
import { AppGlyph } from "./icons";
import { useOs, type DeskIcon, type OsWindow } from "./store";
import { WindowFrame } from "./Window";
import { MenuBar } from "./MenuBar";
import { Dock } from "./Dock";
import { StartMenu } from "./StartMenu";
import { Wallpaper } from "./Wallpaper";
import { WidgetLayer } from "./Widgets";
import { CommandPalette } from "./CommandPalette";
import { NotificationCenter, useNotifications } from "./NotificationCenter";
import { MissionControl } from "./MissionControl";
import { ContextMenu } from "./ContextMenu";
import { WindowSwitcher } from "./WindowSwitcher";
import { LockOverlay } from "./LockOverlay";
import { Toasts } from "./Toasts";
import { useThemeSync } from "./use-theme";

type DeskLayout = { icons?: DeskIcon[]; dock?: string[] | null; wallpaper?: string | null };

/**
 * The desktop shell.
 *
 * Composition only: state and persistence live here, while the menu bar, dock,
 * launcher, widgets, palette, notification centre, Mission Control, context menu
 * and lock screen are their own components. That keeps this file about the OS
 * lifecycle — boot, hydrate, autosave, shortcuts — instead of 900 lines of JSX.
 */
export function DesktopShell() {
  const windows = useOs((s) => s.windows);
  const snap = useOs((s) => s.snap);
  const settings = useOs((s) => s.settings);
  const startOpen = useOs((s) => s.startOpen);
  const notifOpen = useOs((s) => s.notifOpen);
  const desktopIcons = useOs((s) => s.desktopIcons);
  const selection = useOs((s) => s.selection);
  const rubber = useOs((s) => s.rubber);
  const dockApps = useOs((s) => s.dockApps);
  const wallpaperOverride = useOs((s) => s.wallpaperOverride);
  const [clock, setClock] = useState(new Date());
  const rubberOrigin = useRef<{ x: number; y: number } | null>(null);
  const iconDrag = useRef<{ ids: string[]; x: number; y: number } | null>(null);

  useThemeSync();
  const { unread } = useNotifications();

  const boot = useQuery({
    queryKey: ["trosmos-boot"],
    queryFn: async () => {
      // Static SPA: no server endpoints — seed local defaults instead of
      // fetching /_server (which returns index.html, not JSON).
      if (isStaticSPA) {
        return {
          settings: {},
          workspaces: [{ id: "default", name: "Home", is_active: true }],
          notifications: [],
          apps: [],
          favorites: [],
          recent: [],
          reminders: [],
        };
      }
      return bootOs();
    },
  });

  async function hydrateWorkspace(workspaceId: string) {
    useOs.getState().setWorkspace(workspaceId);
    const [layout, desk] = await Promise.all([
      loadLayoutFn({ data: { workspaceId } }),
      loadDesktopFn({ data: { workspaceId } }).catch(() => null),
    ]);
    useOs.getState().hydrateLayout(Array.isArray(layout) ? (layout as OsWindow[]) : []);
    if (desk) {
      const parsed = decode<DeskLayout>(desk, {});
      if (parsed.icons?.length) useOs.getState().setIcons(parsed.icons);
      if (parsed.dock?.length) useOs.getState().setDock(parsed.dock);
      useOs.getState().setWallpaperOverride(parsed.wallpaper ?? null);
    }
    // Layout restore is complete; deep links may now open windows safely.
    useOs.getState().setLayoutReady(true);
  }

  // Boot: settings + active workspace, then hydrate that workspace's layout.
  useEffect(() => {
    if (!boot.data) return;
    const data = boot.data as {
      settings: typeof settings;
      workspaces: Array<{ id: string; is_active: boolean | string }>;
    };
    // Static SPA: no server endpoints — finish hydration with local defaults.
    if (isStaticSPA) {
      useOs.getState().setSettings(data.settings ?? {});
      useOs.getState().setHydrated(true);
      useOs.getState().setLayoutReady(true);
      return;
    }
    useOs.getState().setSettings(data.settings);
    useOs.getState().setHydrated(true);
    const active = asArray(data.workspaces).find((w) => w.is_active === true || w.is_active === "t");
    if (!active) {
      useOs.getState().setLayoutReady(true);
      return;
    }
    const live = useOs.getState();
    if (live.workspaceId === active.id && live.windows.length) {
      useOs.getState().setLayoutReady(true);
      return;
    }
    void hydrateWorkspace(active.id);
  }, [boot.data]);

  // Clock + online/offline reconciliation of the mutation queue.
  useEffect(() => {
    const tick = window.setInterval(() => setClock(new Date()), 1000);
    const sync = async () => {
      const result = await flushQueue((rec) =>
        applyMutationFn({
          data: { op: rec.op, idempotencyKey: rec.idempotencyKey, payload: rec.payload as never },
        }),
      );
      const left = await listQueued();
      useOs.getState().setSyncPending(left.filter((r) => r.status !== "applied").length);
      if (result.failed > 0) {
        // Surface it once per flush instead of failing silently: the changes are
        // still queued and will retry on the next reconnect.
        useOs.getState().pushToast({
          title: `${result.failed} change${result.failed === 1 ? "" : "s"} could not sync`,
          body: "They stay queued and retry automatically.",
          kind: "warning",
        });
      }
    };
    const on = () => {
      const next = navigator.onLine;
      useOs.getState().setOnline(next);
      if (next) void sync();
    };
    window.addEventListener("online", on);
    window.addEventListener("offline", on);
    on();
    // A change made while offline is queued from an app, not here, so poll the
    // counter while the connection is down to keep the status honest.
    const poll = window.setInterval(() => {
      if (!navigator.onLine) {
        void listQueued().then((rows) =>
          useOs.getState().setSyncPending(rows.filter((r) => r.status !== "applied").length),
        );
      }
    }, 5000);
    return () => {
      window.clearInterval(tick);
      window.clearInterval(poll);
      window.removeEventListener("online", on);
      window.removeEventListener("offline", on);
    };
  }, []);

  // Auto-lock after inactivity, only when the user asked for it.
  useEffect(() => {
    const minutes = settings.autoLockMinutes;
    if (!minutes) return;
    let timer = 0;
    const reset = () => {
      window.clearTimeout(timer);
      if (useOs.getState().locked) return;
      timer = window.setTimeout(() => useOs.getState().setLocked(true), minutes * 60_000);
    };
    reset();
    const events: Array<keyof WindowEventMap> = ["pointerdown", "pointermove", "keydown", "wheel", "focus"];
    events.forEach((e) => window.addEventListener(e, reset, { passive: true }));
    return () => {
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, reset));
    };
  }, [settings.autoLockMinutes]);

  // Keyboard: shortcuts, desktop icon navigation, rubber-band selection.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA" || Boolean((e.target as HTMLElement | null)?.isContentEditable);
      const hit = matchShortcut({ metaKey: e.metaKey, ctrlKey: e.ctrlKey, altKey: e.altKey, shiftKey: e.shiftKey, key: e.key });
      const s = useOs.getState();

      if (!hit && !typing) {
        if (e.key === "Enter" && s.selection.length) {
          e.preventDefault();
          const ic = s.desktopIcons.find((i) => i.id === s.selection[0]);
          if (ic?.path) s.openApp(ic.appId || "files", { path: ic.path });
          else if (ic?.appId) s.openApp(ic.appId);
          return;
        }
        if ((e.key === "Delete" || e.key === "Backspace") && s.selection.length && !s.focusedId) {
          e.preventDefault();
          s.setIcons(s.desktopIcons.filter((ic) => !s.selection.includes(ic.id)));
          s.selectIcons([]);
          return;
        }
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key) && s.desktopIcons.length) {
          e.preventDefault();
          const icons = [...s.desktopIcons].sort((a, b) => a.y - b.y || a.x - b.x);
          const cur = icons.findIndex((ic) => s.selection.includes(ic.id));
          let next = cur < 0 ? 0 : cur;
          if (e.key === "ArrowDown" || e.key === "ArrowRight") next = Math.min(icons.length - 1, next + 1);
          else next = Math.max(0, next - 1);
          s.selectIcons([icons[next].id]);
          return;
        }
      }
      if (!hit) return;
      if (typing && hit.action !== "escape" && hit.action !== "save" && hit.action !== "find") return;

      switch (hit.action) {
        case "palette":
          e.preventDefault();
          s.setPalette(!s.paletteOpen);
          break;
        case "ai":
          e.preventDefault();
          s.openApp("ai");
          break;
        case "search":
          e.preventDefault();
          s.openApp("search");
          break;
        case "launcher":
          e.preventDefault();
          s.setStart(!s.startOpen);
          break;
        case "overview":
          e.preventDefault();
          s.setMission(!s.missionOpen);
          break;
        case "cycle":
          e.preventDefault();
          s.setSwitcher(true);
          s.cycle();
          break;
        case "close":
          e.preventDefault();
          s.closeFocused();
          break;
        case "minimize":
          e.preventDefault();
          if (s.focusedId) s.minimize(s.focusedId);
          break;
        case "maximize":
          e.preventDefault();
          if (s.focusedId) s.toggleMax(s.focusedId);
          break;
        case "snap-left":
          e.preventDefault();
          s.tile("left");
          break;
        case "snap-right":
          e.preventDefault();
          s.tile("right");
          break;
        case "snap-max":
          e.preventDefault();
          s.tile("max");
          break;
        case "tile-quad":
          e.preventDefault();
          s.tile("quad");
          break;
        case "escape":
          if (s.missionOpen) return s.setMission(false);
          if (s.paletteOpen) return s.setPalette(false);
          if (s.startOpen) return s.setStart(false);
          if (s.notifOpen) return s.setNotif(false);
          if (s.switcherOpen) return s.setSwitcher(false);
          if (s.contextMenu) return s.setContext(null);
          s.closeFocused();
          break;
        case "lock":
          e.preventDefault();
          s.setLocked(true);
          break;
        case "files":
          e.preventDefault();
          s.openApp("files");
          break;
        case "terminal":
          e.preventDefault();
          s.openApp("terminal");
          break;
        case "notes":
          e.preventDefault();
          s.openApp("notes");
          break;
        case "tasks":
          e.preventDefault();
          s.openApp("tasks");
          break;
        case "settings":
          e.preventDefault();
          s.openApp("settings");
          break;
        case "select-all":
          if (!typing) {
            e.preventDefault();
            s.selectIcons(s.desktopIcons.map((i) => i.id));
          }
          break;
        default:
          if (hit.action.startsWith("dock-")) {
            e.preventDefault();
            const id = s.dockApps[Number(hit.action.slice(5)) - 1];
            if (id) s.openApp(id);
          } else if (hit.action.startsWith("workspace-") && !typing) {
            e.preventDefault();
            const idx = Number(hit.action.slice("workspace-".length)) - 1;
            void workspacesFn().then((list) => {
              const ws = (list as Array<{ id: string }>)[idx];
              if (ws) void switchWorkspaceFn({ data: { id: ws.id } }).then(() => hydrateWorkspace(ws.id));
            });
          }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Debounced layout persistence (windows and desktop icons are separate rows).
  useEffect(() => {
    const id = window.setTimeout(() => {
      const ws = useOs.getState().workspaceId;
      if (!ws) return;
      void saveLayoutFn({ data: { workspaceId: ws, layout: useOs.getState().serialize() } });
    }, 800);
    return () => window.clearTimeout(id);
  }, [windows]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const ws = useOs.getState().workspaceId;
      if (!ws) return;
      void saveDesktopFn({
        data: {
          workspaceId: ws,
          icons: useOs.getState().desktopIcons.map((ic) => ({
            id: ic.id,
            appId: ic.appId,
            path: ic.path,
            kind: ic.kind ?? (ic.path ? "file" : "app"),
            x: ic.x,
            y: ic.y,
            label: ic.label,
          })),
          dock: useOs.getState().dockApps,
          wallpaper: useOs.getState().wallpaperOverride,
        },
      });
    }, 900);
    return () => window.clearTimeout(id);
  }, [desktopIcons, dockApps, wallpaperOverride]);

  const paper = wallpaperOverride || settings.wallpaper || "aurora";

  /** Route a desktop file/app to the app that can actually open it. */
  function openPath(path: string, appId?: string) {
    const name = path.toLowerCase();
    const s = useOs.getState();
    if (/\.(png|jpe?g|gif|webp|avif|svg)$/.test(name)) s.openApp("photos", { path });
    else if (name.endsWith(".zip")) s.openApp("archive", { path });
    else if (/\.(mp3|wav|ogg|m4a|mp4|webm|mov)$/.test(name)) s.openApp("media", { path });
    else if (name.endsWith(".pdf")) s.openApp("viewer", { path });
    else s.openApp(appId || "files", { path });
  }

  const activateIcon = (ic: DeskIcon) => {
    if (ic.path) {
      if (/\.(md|markdown|txt)$/i.test(ic.path) && ic.appId === "notes") useOs.getState().openApp(ic.appId, { path: ic.path });
      else if (ic.appId) openPath(ic.path, ic.appId);
      else openPath(ic.path);
    } else if (ic.appId) useOs.getState().openApp(ic.appId);
  };

  return (
    <div
      className={`relative h-full min-h-0 overflow-hidden bg-[var(--bg-app)] ${settings.largePointer ? "large-pointer" : ""}`}
      onClick={() => {
        useOs.getState().setStart(false);
        useOs.getState().setContext(null);
        useOs.getState().selectIcons([]);
      }}
    >
      <Wallpaper id={paper} dim={settings.wallpaperDim} />

      <a href="#desktop-main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[100] focus:rounded focus:bg-surface-3 focus:px-2 focus:py-1">
        Skip to desktop
      </a>

      <MenuBar
        now={clock}
        unread={unread}
        onStart={() => useOs.getState().setStart(!startOpen)}
        onNotifications={() => useOs.getState().setNotif(!notifOpen)}
        onPalette={() => useOs.getState().setPalette(true)}
        onMission={() => useOs.getState().setMission(true)}
      />

      <div
        id="desktop-main"
        className="absolute inset-0 top-9"
        onContextMenu={(e) => {
          if ((e.target as HTMLElement).closest("[data-desk-icon]")) return;
          e.preventDefault();
          useOs.getState().setContext({
            x: e.clientX,
            y: e.clientY,
            items: [
              { label: "Mission Control", action: "mission" },
              { label: "Tile windows", action: "tile" },
              { label: "New Files window", action: "files" },
              { label: "Change wallpaper", action: "wallpaper" },
            ],
            onAction: (action) => {
              const s = useOs.getState();
              if (action === "mission") s.setMission(true);
              if (action === "tile") s.tile("quad");
              if (action === "files") s.openApp("files");
              if (action === "wallpaper") s.openApp("settings");
            },
          });
        }}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          if ((e.target as HTMLElement).closest("[data-desk-icon]")) return;
          const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          rubberOrigin.current = { x, y };
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          useOs.getState().setRubber({ x, y, w: 0, h: 0 });
          useOs.getState().selectIcons([]);
        }}
        onPointerMove={(e) => {
          const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
          const px = e.clientX - rect.left;
          const py = e.clientY - rect.top;
          if (iconDrag.current) {
            const dx = e.clientX - iconDrag.current.x;
            const dy = e.clientY - iconDrag.current.y;
            iconDrag.current = { ...iconDrag.current, x: e.clientX, y: e.clientY };
            useOs.getState().moveIcons(iconDrag.current.ids, dx, dy);
            return;
          }
          if (!rubberOrigin.current) return;
          const x = Math.min(rubberOrigin.current.x, px);
          const y = Math.min(rubberOrigin.current.y, py);
          const w = Math.abs(px - rubberOrigin.current.x);
          const h = Math.abs(py - rubberOrigin.current.y);
          useOs.getState().setRubber({ x, y, w, h });
          const ids = useOs
            .getState()
            .desktopIcons.filter((ic) => ic.x + 80 > x && ic.x < x + w && ic.y + 72 > y && ic.y < y + h)
            .map((ic) => ic.id);
          useOs.getState().selectIcons(ids);
        }}
        onPointerUp={() => {
          rubberOrigin.current = null;
          iconDrag.current = null;
          useOs.getState().setRubber(null);
        }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const vfsPath = e.dataTransfer.getData("application/x-trosmos-path");
          const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          if (vfsPath) {
            const name = vfsPath.slice(vfsPath.lastIndexOf("/") + 1) || "Item";
            const icons = useOs.getState().desktopIcons;
            useOs.getState().setIcons([
              ...icons,
              {
                id: `desk_file_${Date.now().toString(16)}`,
                appId: name.includes(".") ? "editor" : "files",
                path: vfsPath,
                kind: "file",
                x,
                y,
                label: name,
              },
            ]);
            return;
          }
          const files = e.dataTransfer.files;
          if (!files?.length) return;
          void (async () => {
            for (const file of Array.from(files)) {
              try {
                const buf = await file.arrayBuffer();
                const isText = file.type.startsWith("text/") || /\.(md|json|txt|js|ts|css|html|svg)$/i.test(file.name);
                let created: { path?: string; name?: string } | null = null;
                if (isText) {
                  created = decode<{ path: string; name: string }>(
                    await createFileFn({ data: { parent: "/Home/Desktop", name: file.name, content: new TextDecoder().decode(buf) } }),
                  );
                } else {
                  const bytes = new Uint8Array(buf);
                  let bin = "";
                  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
                  created = decode<{ path: string; name: string }>(
                    await createFileFn({ data: { parent: "/Home/Desktop", name: file.name, content: btoa(bin), encoding: "base64" } }),
                  );
                }
                if (created?.path) {
                  const icons = useOs.getState().desktopIcons;
                  useOs.getState().setIcons([
                    ...icons,
                    {
                      id: `desk_file_${Date.now().toString(16)}_${icons.length}`,
                      appId: /\.(png|jpe?g|gif|webp|svg)$/i.test(file.name) ? "photos" : "editor",
                      path: created.path,
                      kind: "file",
                      x: x + icons.length * 8,
                      y: y + icons.length * 8,
                      label: created.name || file.name,
                    },
                  ]);
                }
              } catch {
                /* quota or auth — the file simply stays in the Files app */
              }
            }
          })();
        }}
      >
        {settings.showDesktopIcons
          ? desktopIcons.map((ic) => {
              const def = ic.appId ? APP_BY_ID[ic.appId] : null;
              const selected = selection.includes(ic.id);
              return (
                <button
                  key={ic.id}
                  type="button"
                  data-desk-icon
                  style={{ left: ic.x, top: ic.y }}
                  aria-pressed={selected}
                  className={`absolute flex w-20 flex-col items-center gap-1 rounded-xl px-1 py-1 text-center transition-colors ${
                    selected ? "bg-surface-2 ring-1 ring-line-strong" : "hover:bg-surface-1"
                  }`}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    if (e.shiftKey || e.metaKey || e.ctrlKey) useOs.getState().toggleIcon(ic.id);
                    else if (!selection.includes(ic.id)) useOs.getState().selectIcons([ic.id]);
                    iconDrag.current = {
                      ids: useOs.getState().selection.includes(ic.id) ? useOs.getState().selection : [ic.id],
                      x: e.clientX,
                      y: e.clientY,
                    };
                  }}
                  onDoubleClick={() => activateIcon(ic)}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    useOs.getState().setContext({
                      x: e.clientX,
                      y: e.clientY,
                      items: [
                        { label: "Open", action: "open" },
                        { label: "Remove from desktop", action: "remove", danger: true },
                      ],
                      onAction: (action) => {
                        if (action === "open") activateIcon(ic);
                        if (action === "remove") {
                          useOs.getState().setIcons(useOs.getState().desktopIcons.filter((x) => x.id !== ic.id));
                        }
                      },
                    });
                  }}
                >
                  <AppGlyph id={ic.appId || "files"} icon={def?.icon || "folder"} size={18} />
                  <span className="line-clamp-2 text-[11px] leading-tight text-fg drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                    {def?.name || ic.label || "Item"}
                  </span>
                </button>
              );
            })
          : null}

        {rubber ? (
          <div
            className="pointer-events-none absolute border border-[var(--accent)] bg-[var(--accent-soft)]"
            style={{ left: rubber.x, top: rubber.y, width: rubber.w, height: rubber.h }}
          />
        ) : null}
      </div>

      <WidgetLayer now={clock} />

      {snap ? (
        <div
          className="pointer-events-none absolute rounded-2xl border-2 border-[var(--accent)] bg-[var(--accent-soft)]"
          style={{ left: snap.x, top: snap.y, width: snap.w, height: snap.h, zIndex: 40 }}
        />
      ) : null}

      {windows.map((w) => (
        <WindowFrame key={w.id} win={w} />
      ))}

      <Dock />
      <StartMenu />
      <CommandPalette />
      <NotificationCenter />
      <WindowSwitcher />
      <MissionControl />
      <ContextMenu />
      <WorkspaceStrip onSwitch={hydrateWorkspace} />
      <MobileBar />
      <Toasts />
      <LockOverlay />

      {boot.isError ? (
        <div role="alert" className="absolute bottom-24 left-1/2 z-[90] -translate-x-1/2 rounded-xl bg-danger-soft px-3 py-2 text-sm text-danger">
          Trosmos could not load your workspace. Reload — if it keeps failing, sign out and back in.
        </div>
      ) : null}
    </div>
  );
}

function WorkspaceStrip({ onSwitch }: { onSwitch: (id: string) => Promise<void> }) {
  const [list, setList] = useState<Array<{ id: string; name: string; is_active: boolean | string }>>([]);
  useEffect(() => {
    void safeArray(workspacesFn).then((w) => setList(w as typeof list));
  }, []);
  if (list.length < 2) return null;
  return (
    <div className="absolute bottom-4 left-3 z-40 hidden flex-col items-start gap-1.5 lg:flex" aria-label="Workspaces">
      <Layers size={12} className="mb-0.5 text-faint" aria-hidden />
      {list.map((w) => {
        const active = w.is_active === true || w.is_active === "t";
        return (
          <button
            key={w.id}
            type="button"
            title={w.name}
            aria-label={`Switch to ${w.name}`}
            className={`h-1.5 rounded-full transition-all ${active ? "w-6 bg-[var(--accent)]" : "w-1.5 bg-surface-3 hover:bg-line-strong"}`}
            onClick={async () => {
              await switchWorkspaceFn({ data: { id: w.id } });
              await onSwitch(w.id);
              setList((await safeArray(workspacesFn)) as typeof list);
            }}
          />
        );
      })}
    </div>
  );
}

/** Bottom bar on phones: the five pinned apps plus the launcher. */
function MobileBar() {
  const mobile = useOs((s) => s.mobileApp);
  const dock = useOs((s) => s.dockApps);
  return (
    <nav
      aria-label="Mobile dock"
      className="glass-strong absolute bottom-0 left-0 right-0 z-[65] flex items-center justify-around rounded-none border-x-0 border-b-0 pb-[env(safe-area-inset-bottom)] pt-1.5 md:hidden"
    >
      {dock.slice(0, 5).map((id) => {
        const def = APP_BY_ID[id];
        if (!def) return null;
        return (
          <button
            key={id}
            type="button"
            className={`flex flex-col items-center gap-0.5 rounded-lg px-3 py-1 ${mobile === id ? "text-fg" : "text-muted"}`}
            onClick={() => useOs.getState().openApp(id)}
            aria-label={def.name}
          >
            <AppGlyph id={id} icon={def.icon} size={16} />
            <span className="text-[9px] leading-none">{def.name.split(" ")[0]}</span>
          </button>
        );
      })}
    </nav>
  );
}
