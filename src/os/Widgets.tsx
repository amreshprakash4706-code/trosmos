import { useCallback, useEffect, useState } from "react";
import { Check, ChevronDown, Plus } from "lucide-react";
import {
  createNoteFn,
  listEventsExpandedFn,
  listTodosFn,
  statsFn,
  updateTodoFn,
  decode,
} from "@/lib/trosmos/api";
import { formatBytes, formatClock, formatLongDate } from "@/lib/trosmos/core";
import { useOs } from "./store";

/**
 * Desktop widgets — real data only.
 *
 * Each card reads the same server functions the apps use, so nothing here is a
 * mock. The column is ordered and collapsible per device (localStorage): a phone
 * and a 27" monitor should not share a widget layout.
 */

type WidgetId = "clock" | "agenda" | "tasks" | "note" | "system";

const STORAGE_KEY = "trosmos.widgets.v2";

type State = Record<WidgetId, boolean>;

const DEFAULTS: State = { clock: true, agenda: true, tasks: true, note: false, system: false };

function readState(): State {
  if (typeof window === "undefined") return DEFAULTS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULTS, ...(JSON.parse(raw) as Partial<State>) } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

function writeState(state: State) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* private mode */
  }
}

export function WidgetLayer({ now }: { now: Date }) {
  const settings = useOs((s) => s.settings);
  const [open, setOpen] = useState<State>(DEFAULTS);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setOpen(readState());
    setMounted(true);
  }, []);

  const toggle = useCallback((id: WidgetId) => {
    setOpen((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      writeState(next);
      return next;
    });
  }, []);

  if (!settings.showWidgets || !mounted) return null;

  const enabled: Array<{ id: WidgetId; on: boolean }> = [
    { id: "clock", on: settings.widgetClock },
    { id: "agenda", on: settings.widgetAgenda },
    { id: "tasks", on: settings.widgetTasks },
    { id: "note", on: settings.widgetNotes },
    { id: "system", on: settings.widgetSystem },
  ];
  const visible = enabled.filter((w) => w.on);
  if (!visible.length) return null;

  return (
    <aside
      aria-label="Desktop widgets"
      className="pointer-events-none absolute bottom-24 right-3 top-12 z-[4] hidden w-[286px] flex-col gap-2 overflow-y-auto pb-2 lg:flex"
    >
      {visible.map(({ id }) => (
        <WidgetCard key={id} id={id} collapsed={!open[id]} onToggle={() => toggle(id)}>
          {id === "clock" ? <ClockWidget now={now} /> : null}
          {id === "agenda" ? <AgendaWidget now={now} /> : null}
          {id === "tasks" ? <TasksWidget /> : null}
          {id === "note" ? <NoteWidget /> : null}
          {id === "system" ? <SystemWidget /> : null}
        </WidgetCard>
      ))}
    </aside>
  );
}

const TITLES: Record<WidgetId, string> = {
  clock: "Clock",
  agenda: "Today",
  tasks: "Tasks",
  note: "Quick note",
  system: "System",
};

function WidgetCard({
  id,
  collapsed,
  onToggle,
  children,
}: {
  id: WidgetId;
  collapsed: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="pointer-events-auto shrink-0 overflow-hidden rounded-2xl border border-line bg-[var(--glass-bg)] shadow-lg backdrop-blur-xl">
      <header className="flex items-center gap-1 px-3 py-1.5">
        <h2 className="flex-1 text-[10px] font-medium uppercase tracking-[0.16em] text-faint">{TITLES[id]}</h2>
        <button
          type="button"
          aria-label={collapsed ? `Expand ${TITLES[id]}` : `Collapse ${TITLES[id]}`}
          aria-expanded={!collapsed}
          onClick={onToggle}
          className="rounded p-0.5 text-faint hover:bg-surface-2 hover:text-fg"
        >
          <ChevronDown size={13} className={collapsed ? "-rotate-90 transition-transform" : "transition-transform"} />
        </button>
      </header>
      {collapsed ? null : <div className="px-3 pb-3">{children}</div>}
    </section>
  );
}

function ClockWidget({ now }: { now: Date }) {
  const clockFormat = useOs((s) => s.settings.clockFormat);
  const time = formatClock(now, clockFormat);
  const date = formatLongDate(now);
  return (
    <div>
      <div className="font-display text-3xl font-semibold leading-none tabular-nums">{time}</div>
      <div className="mt-1 text-xs text-muted">{date}</div>
    </div>
  );
}

type EventRow = { id: string; title: string; starts_at: string; ends_at?: string | null; location?: string | null };

function AgendaWidget({ now }: { now: Date }) {
  const [events, setEvents] = useState<EventRow[] | null>(null);
  const bucket = Math.floor(now.getTime() / 3_600_000);

  useEffect(() => {
    let alive = true;
    const dayStart = new Date();
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(dayStart.getTime() + 2 * 86_400_000);
    void listEventsExpandedFn({ data: { from: dayStart.toISOString(), to: dayEnd.toISOString() } })
      .then((rows) => alive && setEvents(decode<EventRow[]>(rows, [])))
      .catch(() => alive && setEvents([]));
    return () => {
      alive = false;
    };
  }, [bucket]);

  if (events === null) return <p className="text-xs text-faint">Loading agenda…</p>;
  const upcoming = events.filter((e) => new Date(e.ends_at || e.starts_at).getTime() >= now.getTime()).slice(0, 3);
  if (!upcoming.length) {
    return (
      <div>
        <p className="text-sm">Nothing left today.</p>
        <button
          type="button"
          className="mt-1.5 text-xs text-accent-text hover:underline"
          onClick={() => useOs.getState().openApp("calendar")}
        >
          Open calendar
        </button>
      </div>
    );
  }
  return (
    <ul className="space-y-1.5">
      {upcoming.map((e) => (
        <li key={e.id}>
          <button
            type="button"
            className="flex w-full gap-2 rounded-lg px-1 py-0.5 text-left text-xs hover:bg-surface-1"
            onClick={() => useOs.getState().openApp("calendar", { eventId: e.id })}
          >
            <span className="w-11 shrink-0 tabular-nums text-muted">
              {new Date(e.starts_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </span>
            <span className="min-w-0 flex-1 truncate">{e.title}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

type TodoRow = { id: string; title: string; status: string; priority: string; due_at: string | null };

function TasksWidget() {
  const workspaceId = useOs((s) => s.workspaceId);
  const [todos, setTodos] = useState<TodoRow[] | null>(null);

  const load = useCallback(() => {
    void listTodosFn({ data: { workspaceId } })
      .then((rows) => setTodos(decode<TodoRow[]>(rows, [])))
      .catch(() => setTodos([]));
  }, [workspaceId]);

  useEffect(load, [load]);

  if (todos === null) return <p className="text-xs text-faint">Loading tasks…</p>;
  const open = todos.filter((t) => t.status !== "done").slice(0, 4);
  if (!open.length) {
    return (
      <button type="button" className="text-xs text-accent-text hover:underline" onClick={() => useOs.getState().openApp("tasks")}>
        No open tasks — add one
      </button>
    );
  }
  return (
    <ul className="space-y-1">
      {open.map((t) => (
        <li key={t.id} className="flex items-start gap-2">
          <button
            type="button"
            aria-label={`Complete ${t.title}`}
            className="mt-0.5 grid size-4 shrink-0 place-items-center rounded border border-line-strong text-transparent transition-colors hover:border-[var(--success)] hover:text-success"
            onClick={async () => {
              await updateTodoFn({ data: { id: t.id, status: "done" } });
              load();
            }}
          >
            <Check size={10} />
          </button>
          <button
            type="button"
            className="min-w-0 flex-1 text-left text-xs leading-snug hover:text-accent-text"
            onClick={() => useOs.getState().openApp("tasks", { taskId: t.id })}
          >
            <span className="block truncate">{t.title}</span>
            {t.due_at ? <span className="text-[10px] text-faint">{new Date(t.due_at).toLocaleDateString()}</span> : null}
          </button>
        </li>
      ))}
    </ul>
  );
}

function NoteWidget() {
  const workspaceId = useOs((s) => s.workspaceId);
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        await createNoteFn({ data: { title: text.trim().split("\n")[0].slice(0, 60), content: text, workspaceId } });
        setText("");
        setSaved(true);
        window.setTimeout(() => setSaved(false), 1800);
      }}
    >
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        placeholder="Capture a thought…"
        aria-label="Quick note"
        className="w-full resize-none rounded-lg border border-line bg-surface-1 px-2 py-1.5 text-xs outline-none focus:border-[var(--accent)]"
      />
      <div className="mt-1 flex items-center justify-between">
        <span className="text-[10px] text-faint">{saved ? "Saved to Notes" : "Ctrl + Enter to save"}</span>
        <button
          type="submit"
          className="flex items-center gap-1 rounded-lg bg-[var(--accent)] px-2 py-1 text-[11px] text-[var(--accent-fg)]"
        >
          <Plus size={11} /> Save
        </button>
      </div>
    </form>
  );
}

function SystemWidget() {
  const windows = useOs((s) => s.windows.length);
  const online = useOs((s) => s.online);
  const [quota, setQuota] = useState<{ used: number; limit: number; files: number } | null>(null);

  useEffect(() => {
    void statsFn()
      .then((s) => setQuota(decode<{ used: number; limit: number; files: number }>(s)))
      .catch(() => setQuota(null));
  }, []);

  const pct = quota ? Math.min(100, Math.round((quota.used / Math.max(1, quota.limit)) * 100)) : 0;
  return (
    <dl className="space-y-1.5 text-xs">
      <div className="flex justify-between">
        <dt className="text-muted">Windows</dt>
        <dd className="tabular-nums">{windows}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-muted">Network</dt>
        <dd className={online ? "text-success" : "text-warning"}>{online ? "Online" : "Offline"}</dd>
      </div>
      {quota ? (
        <div>
          <div className="flex justify-between">
            <dt className="text-muted">Storage</dt>
            <dd className="tabular-nums">
              {formatBytes(quota.used)} / {formatBytes(quota.limit)}
            </dd>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2">
            <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-0.5 text-[10px] text-faint">{quota.files} files</div>
        </div>
      ) : (
        <div className="text-faint">Storage unavailable</div>
      )}
    </dl>
  );
}
