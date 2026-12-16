import { useEffect, useMemo, useRef, useState } from "react";
import { AppWindow, Command, CornerDownLeft, FileText, Search, Sparkles } from "lucide-react";
import { APP_CATALOG, APP_BY_ID } from "@/lib/trosmos/catalog";
import { searchFn, searchHistoryFn, decode } from "@/lib/trosmos/api";
import { useOs } from "./store";
import { AppGlyph } from "./icons";

type Hit = { id: string; kind: string; title: string; subtitle?: string; path?: string };
type Row = Hit & { group: "Applications" | "Actions" | "Results" };

const ACTIONS: Array<{ id: string; title: string; subtitle: string; run: () => void }> = [
  { id: "act-lock", title: "Lock session", subtitle: "Require your PIN to return", run: () => useOs.getState().setLocked(true) },
  { id: "act-mission", title: "Mission Control", subtitle: "See every open window", run: () => useOs.getState().setMission(true) },
  { id: "act-tile", title: "Tile all windows", subtitle: "Grid the visible windows", run: () => useOs.getState().tile("quad") },
  { id: "act-cascade", title: "Cascade windows", subtitle: "Stack windows diagonally", run: () => useOs.getState().cascade() },
  { id: "act-closeall", title: "Close all windows", subtitle: "Start from an empty desktop", run: () => useOs.getState().closeAll() },
  { id: "act-widgets", title: "Toggle desktop widgets", subtitle: "Clock, agenda, tasks, notes, system", run: () => useOs.getState().setSettings({ showWidgets: !useOs.getState().settings.showWidgets }) },
  { id: "act-settings", title: "Appearance settings", subtitle: "Themes, accent, density, wallpaper", run: () => useOs.getState().openApp("settings") },
  { id: "act-help", title: "Keyboard shortcuts", subtitle: "The full key map", run: () => useOs.getState().openApp("help") },
];

function openHit(hit: Hit) {
  const s = useOs.getState();
  if (hit.kind === "app") s.openApp(hit.id);
  else if (hit.kind === "note") s.openApp("notes", { noteId: hit.id });
  else if (hit.kind === "task") s.openApp("tasks", { taskId: hit.id });
  else if (hit.kind === "event") s.openApp("calendar", { eventId: hit.id });
  else if (hit.kind === "setting") s.openApp("settings");
  else if (hit.path) s.openApp("files", { path: hit.path });
  s.setPalette(false);
}

export function CommandPalette() {
  const open = useOs((s) => s.paletteOpen);
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [history, setHistory] = useState<Array<{ query: string }>>([]);
  const [cursor, setCursor] = useState(0);
  const [searching, setSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setQ("");
    setHits([]);
    setCursor(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    void searchHistoryFn()
      .then((h) => setHistory(h as Array<{ query: string }>))
      .catch(() => setHistory([]));
    return () => window.clearTimeout(id);
  }, [open]);

  // Debounced server search; the client catalog filters instantly meanwhile.
  useEffect(() => {
    if (!open) return;
    const term = q.trim();
    if (term.length < 2) {
      setHits([]);
      setSearching(false);
      return;
    }
    setSearching(true);
    const id = window.setTimeout(() => {
      void searchFn({ data: { query: term } })
        .then((res) => {
          const parsed = decode<{ results: Hit[] }>(res, { results: [] });
          setHits(parsed.results ?? []);
        })
        .catch(() => setHits([]))
        .finally(() => setSearching(false));
    }, 140);
    return () => window.clearTimeout(id);
  }, [q, open]);

  const rows: Row[] = useMemo(() => {
    const term = q.trim().toLowerCase();
    const apps: Row[] = APP_CATALOG.filter(
      (a) => !term || a.name.toLowerCase().includes(term) || a.category.toLowerCase().includes(term) || a.description.toLowerCase().includes(term),
    )
      .slice(0, 8)
      .map((a) => ({ id: a.id, kind: "app", title: a.name, subtitle: a.category, group: "Applications" }));
    const actions: Row[] = ACTIONS.filter((a) => !term || a.title.toLowerCase().includes(term) || a.subtitle.toLowerCase().includes(term))
      .slice(0, 5)
      .map((a) => ({ id: a.id, kind: "action", title: a.title, subtitle: a.subtitle, group: "Actions" }));
    const results: Row[] = hits.map((h) => ({ ...h, group: "Results" }));
    return [...results, ...apps, ...actions];
  }, [q, hits]);

  useEffect(() => {
    setCursor(0);
  }, [q, hits.length]);

  if (!open) return null;

  const run = (row: Row) => {
    if (row.kind === "action") {
      ACTIONS.find((a) => a.id === row.id)?.run();
      useOs.getState().setPalette(false);
      return;
    }
    openHit(row);
  };

  let lastGroup = "";

  return (
    <div
      className="fixed inset-0 z-[80] grid place-items-start overflow-auto bg-[var(--scrim)] px-4 pt-[10vh] backdrop-blur-sm"
      onClick={() => useOs.getState().setPalette(false)}
      role="presentation"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="glass-strong mx-auto w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
          <Search size={16} className="shrink-0 text-faint" />
          <input
            ref={inputRef}
            value={q}
            aria-label="Search apps, files, notes and commands"
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setCursor((c) => Math.min(rows.length - 1, c + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setCursor((c) => Math.max(0, c - 1));
              } else if (e.key === "Enter" && rows[cursor]) {
                e.preventDefault();
                run(rows[cursor]);
              } else if (e.key === "Escape") {
                e.preventDefault();
                useOs.getState().setPalette(false);
              }
            }}
            placeholder="Search apps, files, notes, commands…"
            className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-faint"
          />
          {searching ? <span className="shrink-0 text-[10px] text-faint">searching…</span> : null}
          <kbd className="hidden shrink-0 rounded border border-line px-1.5 py-0.5 text-[10px] text-faint sm:block">Esc</kbd>
        </div>

        {!q && history.length ? (
          <div className="flex flex-wrap gap-1 border-b border-line px-3 py-2">
            <span className="mr-1 text-[10px] uppercase tracking-wide text-faint">Recent</span>
            {history.slice(0, 6).map((h) => (
              <button
                key={h.query}
                type="button"
                className="rounded-full bg-surface-1 px-2 py-0.5 text-[11px] text-muted hover:bg-surface-2 hover:text-fg"
                onClick={() => setQ(h.query)}
              >
                {h.query}
              </button>
            ))}
          </div>
        ) : null}

        <div className="max-h-[52vh] overflow-auto p-1.5" role="listbox" aria-label="Results">
          {rows.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-muted">
              Nothing matches “{q}”. Try a file name, a note title, or an app.
            </p>
          ) : (
            rows.map((row, i) => {
              const showGroup = row.group !== lastGroup;
              lastGroup = row.group;
              const active = i === cursor;
              return (
                <div key={`${row.group}:${row.kind}:${row.id}`}>
                  {showGroup ? (
                    <div className="px-2 pb-1 pt-2 text-[10px] font-medium uppercase tracking-[0.16em] text-faint">{row.group}</div>
                  ) : null}
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    onPointerEnter={() => setCursor(i)}
                    onClick={() => run(row)}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-2 py-1.5 text-left ${active ? "bg-surface-2" : "hover:bg-surface-1"}`}
                  >
                    <RowIcon row={row} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm">{row.title}</span>
                      {row.subtitle ? <span className="block truncate text-[11px] text-faint">{row.subtitle}</span> : null}
                    </span>
                    {active ? <CornerDownLeft size={12} className="shrink-0 text-faint" /> : null}
                  </button>
                </div>
              );
            })
          )}
        </div>

        <footer className="flex items-center justify-between gap-3 border-t border-line px-3 py-1.5 text-[10px] text-faint">
          <span className="flex items-center gap-2">
            <kbd className="rounded border border-line px-1">↑↓</kbd> move
            <kbd className="rounded border border-line px-1">↵</kbd> open
          </span>
          <span className="flex items-center gap-1">
            <Sparkles size={10} /> {APP_BY_ID.ai?.name ?? "Trosmos AI"} understands plain language
          </span>
        </footer>
      </section>
    </div>
  );
}

function RowIcon({ row }: { row: Row }) {
  if (row.kind === "app") {
    const def = APP_BY_ID[row.id];
    return <AppGlyph id={row.id} icon={def?.icon ?? "folder"} size={15} />;
  }
  if (row.kind === "action") return <Command size={15} className="text-accent-text" />;
  if (row.kind === "note") return <FileText size={15} className="text-warning" />;
  return <AppWindow size={15} className="text-muted" />;
}
