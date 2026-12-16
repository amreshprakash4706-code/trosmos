import { useEffect, useRef } from "react";
import { useOs } from "./store";

/** A themed context menu, positioned inside the viewport and keyboard-dismissable. */
export function ContextMenu() {
  const menu = useOs((s) => s.contextMenu);
  const ref = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    if (!menu) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current?.contains(e.target as Node)) return;
      useOs.getState().setContext(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") useOs.getState().setContext(null);
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  if (!menu) return null;

  // Keep the panel on screen even when the click lands near an edge.
  const width = 200;
  const height = Math.min(menu.items.length * 32 + 12, 320);
  const left = Math.min(menu.x, window.innerWidth - width - 8);
  const top = Math.min(menu.y, window.innerHeight - height - 8);

  return (
    <ul
      ref={ref}
      role="menu"
      className="glass-strong fixed z-[95] min-w-[180px] rounded-xl py-1 text-sm shadow-2xl"
      style={{ left, top }}
    >
      {menu.items.map((item, i) =>
        item.label === "-" ? (
          <li key={`sep-${i}`} role="separator" className="my-1 h-px bg-[var(--border)]" />
        ) : (
          <li key={item.action + i} role="none">
            <button
              type="button"
              role="menuitem"
              className={`block w-full px-3 py-1.5 text-left hover:bg-surface-2 ${item.danger ? "text-danger" : ""}`}
              onClick={() => {
                menu.onAction?.(item.action);
                useOs.getState().setContext(null);
              }}
            >
              {item.label}
            </button>
          </li>
        ),
      )}
    </ul>
  );
}
