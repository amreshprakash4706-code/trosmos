import { useEffect } from "react";
import { APP_BY_ID } from "@/lib/trosmos/catalog";
import { useOs } from "./store";
import { AppGlyph } from "./icons";

/** Alt-Tab style window switcher: one card per app, live window counts. */
export function WindowSwitcher() {
  const open = useOs((s) => s.switcherOpen);
  const windows = useOs((s) => s.windows);
  const focusedId = useOs((s) => s.focusedId);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") useOs.getState().setSwitcher(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open || windows.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-[75] grid place-items-center bg-[var(--scrim)] p-6 backdrop-blur-sm"
      onClick={() => useOs.getState().setSwitcher(false)}
      role="dialog"
      aria-label="Switch window"
    >
      <div className="flex max-w-3xl flex-wrap justify-center gap-2" onClick={(e) => e.stopPropagation()}>
        {windows.map((w) => {
          const def = APP_BY_ID[w.appId];
          const active = w.id === focusedId;
          return (
            <button
              key={w.id}
              type="button"
              className={`glass-strong flex w-40 flex-col items-center gap-2 rounded-2xl px-3 py-4 text-center text-xs ${
                active ? "ring-2 ring-[var(--accent)]" : "hover:bg-surface-2"
              }`}
              onClick={() => {
                useOs.getState().focus(w.id);
                useOs.getState().setSwitcher(false);
              }}
            >
              <AppGlyph id={w.appId} icon={def?.icon ?? "window"} size={18} />
              <span className="line-clamp-2">{w.title}</span>
              <span className="text-[10px] text-faint">{w.minimized ? "minimized" : "open"}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
