import { useEffect } from "react";
import { Layers, Maximize2, Minimize2, X, Combine, Ungroup } from "lucide-react";
import { APP_BY_ID } from "@/lib/trosmos/catalog";
import { useOs } from "./store";
import { AppGlyph } from "./icons";

/**
 * Mission Control — every open window on one screen.
 *
 * Cards use each app's accent and live window state, so you can find the window
 * you want without alt-tabbing through titles. Escape, the backdrop and the
 * close button all dismiss it.
 */
export function MissionControl() {
  const open = useOs((s) => s.missionOpen);
  const windows = useOs((s) => s.windows);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") useOs.getState().setMission(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[85] overflow-auto bg-[var(--scrim)] p-4 backdrop-blur-md sm:p-8"
      onClick={() => useOs.getState().setMission(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Mission Control"
    >
      <header className="mx-auto mb-4 flex max-w-6xl flex-wrap items-center gap-2">
        <h2 className="flex items-center gap-2 font-display text-lg">
          <Layers size={16} className="text-accent-text" /> Mission Control
        </h2>
        <span className="text-xs text-faint">{windows.length} window{windows.length === 1 ? "" : "s"}</span>
        <div className="ml-auto flex flex-wrap items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="flex items-center gap-1 rounded-lg bg-surface-2 px-2.5 py-1 text-xs hover:bg-surface-3"
            onClick={() => {
              const ids = useOs.getState().windows.filter((w) => !w.minimized).map((w) => w.id);
              if (ids.length > 1) useOs.getState().groupWindows(ids);
            }}
          >
            <Combine size={12} /> Group visible
          </button>
          <button
            type="button"
            className="flex items-center gap-1 rounded-lg bg-surface-2 px-2.5 py-1 text-xs hover:bg-surface-3"
            onClick={() => {
              const s = useOs.getState();
              s.windows.forEach((w) => s.ungroup(w.id));
            }}
          >
            <Ungroup size={12} /> Ungroup all
          </button>
          <button
            type="button"
            className="flex items-center gap-1 rounded-lg bg-surface-2 px-2.5 py-1 text-xs hover:bg-surface-3"
            onClick={() => useOs.getState().tile("quad")}
          >
            <Maximize2 size={12} /> Tile
          </button>
          <button
            type="button"
            aria-label="Close Mission Control"
            className="rounded-lg p-1 text-muted hover:bg-surface-2 hover:text-fg"
            onClick={() => useOs.getState().setMission(false)}
          >
            <X size={16} />
          </button>
        </div>
      </header>

      <div
        className="mx-auto grid max-w-6xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        onClick={(e) => e.stopPropagation()}
      >
        {windows.length === 0 ? (
          <p className="col-span-full rounded-2xl border border-dashed border-line-strong p-10 text-center text-sm text-muted">
            No windows open. Press <kbd className="rounded border border-line px-1">Ctrl</kbd>{" "}
            <kbd className="rounded border border-line px-1">Space</kbd> for the launcher.
          </p>
        ) : (
          windows.map((w) => {
            const def = APP_BY_ID[w.appId];
            return (
              <article
                key={w.id}
                className="glass-strong group flex flex-col overflow-hidden rounded-2xl border border-line text-left shadow-lg transition-transform hover:-translate-y-0.5"
              >
                <header className="flex items-center gap-2 border-b border-line px-3 py-2">
                  <AppGlyph id={w.appId} icon={def?.icon ?? "window"} size={13} />
                  <h3 className="min-w-0 flex-1 truncate text-sm">{w.title}</h3>
                  <button
                    type="button"
                    aria-label={`Close ${w.title}`}
                    className="rounded p-0.5 text-faint opacity-0 transition-opacity hover:text-danger group-hover:opacity-100"
                    onClick={() => useOs.getState().close(w.id)}
                  >
                    <X size={13} />
                  </button>
                </header>
                <button
                  type="button"
                  className="flex flex-1 items-center justify-center gap-2 px-3 py-8 text-xs text-muted hover:bg-surface-1"
                  onClick={() => {
                    useOs.getState().focus(w.id);
                    useOs.getState().setMission(false);
                  }}
                >
                  {w.minimized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                  <span>
                    {w.minimized ? "Minimized — click to restore" : w.maximized ? "Maximized — click to focus" : "Floating — click to focus"}
                  </span>
                </button>
                <footer className="flex items-center justify-between border-t border-line px-3 py-1 text-[10px] text-faint">
                  <span>{def?.category ?? "App"}</span>
                  <span>{w.snapped ? `snapped ${w.snapped}` : w.groupId ? "grouped" : "free"}</span>
                </footer>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
