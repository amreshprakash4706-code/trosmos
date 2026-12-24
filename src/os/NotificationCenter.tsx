import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { BellOff, CheckCheck, Inbox, Trash2, X } from "lucide-react";
import {
  dismissNotifFn,
  listNotificationsFn,
  markNotifFn,
  notificationActionFn,
  safeArray,
  asArray,
} from "@/lib/trosmos/api";
import { useOs } from "./store";

export type Notif = {
  id: string;
  title: string;
  body: string | null;
  is_read: boolean | string | number;
  created_at: string;
  category?: string;
  data_json?: string | null;
};

function parseNotifData(raw: string | null | undefined): { kind?: string; id?: string } {
  if (!raw) return {};
  try {
    return JSON.parse(raw) as { kind?: string; id?: string };
  } catch {
    return {};
  }
}

export function useNotifications() {
  const query = useQuery({
    queryKey: ["trosmos-notifs"],
    // Static SPA: safeArray short-circuits to [] instead of calling /_server
    // (which returns index.html, not JSON).
    queryFn: () => safeArray<Notif>(listNotificationsFn),
    refetchInterval: 15_000,
  });
  const rows = asArray<Notif>(query.data);
  const unread = rows.filter((n) => n.is_read !== true && n.is_read !== "t" && n.is_read !== 1).length;
  return { query, rows, unread };
}

/** The notification centre: grouped by day, with inline task actions. */
export function NotificationCenter() {
  const open = useOs((s) => s.notifOpen);
  const settings = useOs((s) => s.settings);
  const { query, rows } = useNotifications();

  const groups = useMemo(() => {
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
    const buckets: Array<{ label: string; items: Notif[] }> = [
      { label: "Today", items: [] },
      { label: "Earlier", items: [] },
    ];
    for (const n of rows) {
      const t = new Date(n.created_at).getTime();
      buckets[t >= startOfDay ? 0 : 1].items.push(n);
    }
    return buckets.filter((b) => b.items.length);
  }, [rows]);

  if (!open) return null;

  return (
    <aside
      className="glass-strong absolute right-2 top-11 z-[70] flex max-h-[min(78vh,620px)] w-[min(92vw,360px)] flex-col overflow-hidden rounded-2xl shadow-2xl"
      onClick={(e) => e.stopPropagation()}
      aria-label="Notification centre"
    >
      <header className="flex items-center gap-2 border-b border-line px-3 py-2">
        <h2 className="flex-1 font-display text-sm">Notifications</h2>
        <button
          type="button"
          className="rounded-lg p-1 text-muted hover:bg-surface-2 hover:text-fg"
          title="Mark all as read"
          aria-label="Mark all as read"
          onClick={() => void markNotifFn({ data: { all: true } }).then(() => query.refetch())}
        >
          <CheckCheck size={14} />
        </button>
        <button
          type="button"
          className="rounded-lg p-1 text-muted hover:bg-surface-2 hover:text-fg"
          title="Close"
          aria-label="Close notifications"
          onClick={() => useOs.getState().setNotif(false)}
        >
          <X size={14} />
        </button>
      </header>

      <div className="flex items-center justify-between border-b border-line px-3 py-1.5 text-[11px] text-faint">
        <span>{settings.doNotDisturb ? "Do not disturb is on" : "Alerts are on"}</span>
        <button
          type="button"
          className={`rounded-full px-2 py-0.5 ${settings.doNotDisturb ? "bg-warning-soft text-warning" : "bg-surface-1 text-muted"}`}
          onClick={() => useOs.getState().setSettings({ doNotDisturb: !settings.doNotDisturb })}
        >
          {settings.doNotDisturb ? "Pause" : "Focus"}
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-auto p-2">
        {groups.length === 0 ? (
          <div className="grid place-items-center gap-2 px-4 py-10 text-center text-sm text-muted">
            <Inbox size={26} className="text-faint" />
            You're all caught up.
          </div>
        ) : (
          groups.map((group) => (
            <section key={group.label} className="mb-2">
              <h3 className="px-1 pb-1 text-[10px] font-medium uppercase tracking-[0.16em] text-faint">{group.label}</h3>
              {group.items.map((n) => {
                const data = parseNotifData(n.data_json);
                const unread = n.is_read !== true && n.is_read !== "t" && n.is_read !== 1;
                return (
                  <article
                    key={n.id}
                    className={`mb-1.5 rounded-xl border px-2.5 py-2 text-sm ${
                      unread ? "border-line-strong bg-surface-2" : "border-transparent bg-surface-1"
                    }`}
                  >
                    <div className="flex items-start gap-1.5">
                      {unread ? <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--accent)]" /> : null}
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-medium">{n.title}</div>
                        {n.body ? <p className="line-clamp-2 text-xs leading-snug text-muted">{n.body}</p> : null}
                      </div>
                      <button
                        type="button"
                        aria-label="Dismiss notification"
                        className="rounded p-0.5 text-faint hover:text-danger"
                        onClick={() => void dismissNotifFn({ data: { id: n.id } }).then(() => query.refetch())}
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1 text-[11px]">
                      <button
                        type="button"
                        className="rounded-md bg-surface-2 px-1.5 py-0.5 hover:bg-surface-3"
                        onClick={() => {
                          const s = useOs.getState();
                          if (data.kind === "task") s.openApp("tasks", { taskId: data.id });
                          else if (data.kind === "event") s.openApp("calendar", { eventId: data.id });
                          else if (n.category === "jobs") s.openApp("monitor");
                          s.setNotif(false);
                          void notificationActionFn({ data: { id: n.id, action: "read" } }).then(() => query.refetch());
                        }}
                      >
                        Open
                      </button>
                      {data.kind === "task" ? (
                        <button
                          type="button"
                          className="rounded-md bg-surface-2 px-1.5 py-0.5 hover:bg-surface-3"
                          onClick={() => void notificationActionFn({ data: { id: n.id, action: "complete" } }).then(() => query.refetch())}
                        >
                          Complete
                        </button>
                      ) : null}
                      <button
                        type="button"
                        className="rounded-md bg-surface-2 px-1.5 py-0.5 hover:bg-surface-3"
                        onClick={() => void notificationActionFn({ data: { id: n.id, action: "snooze" } }).then(() => query.refetch())}
                      >
                        Snooze 30m
                      </button>
                    </div>
                  </article>
                );
              })}
            </section>
          ))
        )}
      </div>

      <footer className="border-t border-line px-3 py-1.5 text-[10px] text-faint">
        <BellOff size={10} className="mr-1 inline" />
        Reminders check every minute while Trosmos is open.
      </footer>
    </aside>
  );
}
