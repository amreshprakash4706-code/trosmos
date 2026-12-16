import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Keyboard, LockKeyhole, LogOut, Search, Settings2, Sparkles } from "lucide-react";
import { APP_BY_ID, APP_CATALOG, searchApps } from "@/lib/trosmos/catalog";
import { signOut } from "@/lib/auth/client";
import { useCurrentUser } from "@/lib/auth/use-current-user";
import { useOs } from "./store";
import { AppGlyph } from "./icons";
import { TrosmosMark } from "./Logo";

const CATEGORIES = ["All", "Productivity", "Developer", "System", "Utilities", "Media", "Internet"] as const;

export function StartMenu() {
  const startOpen = useOs((s) => s.startOpen);
  const user = useCurrentUser();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!startOpen) return;
    setQ("");
    const id = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(id);
  }, [startOpen]);

  const apps = useMemo(() => {
    const base = q.trim() ? searchApps(q) : APP_CATALOG;
    return cat === "All" ? base : base.filter((a) => a.category === cat);
  }, [q, cat]);

  if (!startOpen) return null;

  return (
    <div
      className="absolute inset-x-0 bottom-0 top-9 z-[70] flex items-end justify-center bg-[var(--scrim)] px-3 pb-3 backdrop-blur-sm sm:pb-20"
      onClick={() => useOs.getState().setStart(false)}
    >
      <section
        aria-label="Application launcher"
        role="dialog"
        aria-modal="false"
        className="glass-strong animate-rise flex max-h-[min(78vh,620px)] w-full max-w-2xl flex-col overflow-hidden rounded-3xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <Search size={15} className="text-faint" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") useOs.getState().setStart(false);
              if (e.key === "Enter" && apps[0]) {
                useOs.getState().openApp(apps[0].id);
                useOs.getState().setStart(false);
              }
            }}
            placeholder="Search apps…"
            aria-label="Search applications"
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-faint"
          />
          <kbd className="hidden rounded border border-line px-1.5 py-0.5 text-[10px] text-faint sm:block">Esc</kbd>
        </div>

        <div className="flex flex-wrap gap-1 border-b border-line px-3 py-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-full px-2.5 py-1 text-[11px] transition-colors ${
                cat === c ? "bg-[var(--accent)] text-[var(--accent-fg)]" : "bg-surface-1 text-muted hover:bg-surface-2"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="min-h-0 flex-1 overflow-auto p-3">
          {apps.length ? (
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {apps.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => useOs.getState().openApp(a.id)}
                  className="group flex items-center gap-2.5 rounded-2xl p-2 text-left transition-colors hover:bg-surface-2"
                >
                  <AppGlyph id={a.id} icon={a.icon} size={17} />
                  <span className="min-w-0">
                    <span className="block truncate text-sm">{a.name}</span>
                    <span className="block truncate text-[11px] text-faint">{a.category}</span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="p-6 text-center text-sm text-muted">
              Nothing matches “{q}”. Try the command palette with {""}
              <kbd className="rounded border border-line px-1">Ctrl</kbd> + <kbd className="rounded border border-line px-1">K</kbd>.
            </p>
          )}
        </div>

        <footer className="flex items-center justify-between gap-2 border-t border-line bg-surface-1 px-3 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <TrosmosMark size={16} />
            <span className="min-w-0">
              <span className="block truncate text-xs">{user?.displayName || "Trosmos operator"}</span>
              <span className="block truncate text-[10px] text-faint">{user?.primaryEmail || "Local session"}</span>
            </span>
          </div>
          <div className="flex items-center gap-1">
            <FooterBtn label="Ask Trosmos AI" onClick={() => useOs.getState().openApp("ai")}>
              <Sparkles size={13} />
            </FooterBtn>
            <FooterBtn label="Settings" onClick={() => useOs.getState().openApp("settings")}>
              <Settings2 size={13} />
            </FooterBtn>
            <FooterBtn label="Keyboard shortcuts" onClick={() => useOs.getState().openApp("help")}>
              <Keyboard size={13} />
            </FooterBtn>
            <FooterBtn label="Lock session" onClick={() => useOs.getState().setLocked(true)}>
              <LockKeyhole size={13} />
            </FooterBtn>
            <FooterBtn
              label="Sign out"
              onClick={() => {
                void signOut("/");
              }}
            >
              <LogOut size={13} />
            </FooterBtn>
          </div>
        </footer>
      </section>
    </div>
  );
}

function FooterBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      className="grid size-8 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg"
    >
      {children}
    </button>
  );
}

export function StartMenuHint() {
  return (
    <span className="flex items-center gap-1 text-[11px] text-faint">
      <ArrowRight size={11} /> Enter to open the first match · {APP_BY_ID.ai.name} is one keystroke away
    </span>
  );
}
