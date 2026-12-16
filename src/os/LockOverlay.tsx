import { useEffect, useRef, useState } from "react";
import { Delete, LogOut, Unlock } from "lucide-react";
import { signOut } from "@/lib/auth/client";
import { useCurrentUser } from "@/lib/auth/use-current-user";
import { verifyPin } from "@/lib/trosmos/pin";
import { formatClock, formatLongDate } from "@/lib/trosmos/core";
import { useOs } from "./store";
import { TrosmosMark } from "./Logo";
import { Wallpaper } from "./Wallpaper";

/** The session lock: wallpaper, clock, and either a PIN pad or one-tap unlock. */
export function LockOverlay() {
  const locked = useOs((s) => s.locked);
  const settings = useOs((s) => s.settings);
  const user = useCurrentUser();
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const hasPin = Boolean(settings.lockPinHash);

  useEffect(() => {
    if (!locked) return;
    setPin("");
    setError(false);
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 10_000);
    const focus = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(focus);
    };
  }, [locked]);

  if (!locked) return null;

  const unlock = async () => {
    const ok = await verifyPin(pin, settings.lockPinHash);
    if (!ok) {
      setError(true);
      setPin("");
      window.setTimeout(() => setError(false), 900);
      return;
    }
    setPin("");
    useOs.getState().setLocked(false);
  };

  return (
    <div className="fixed inset-0 z-[120] grid place-items-center overflow-hidden px-4" role="dialog" aria-label="Session locked">
      <Wallpaper id={settings.wallpaper} dim={(settings.wallpaperDim ?? 0.18) + 0.1} />
      <div className="glass-strong relative z-10 w-[min(92vw,360px)] rounded-3xl p-7 text-center shadow-2xl">
        <span className="mx-auto grid size-12 place-items-center rounded-2xl border border-line bg-surface-1">
          <TrosmosMark size={22} />
        </span>
        <div className="mt-3 font-display text-4xl font-semibold tabular-nums">
          {now ? formatClock(now, settings.clockFormat) : "--:--"}
        </div>
        <p className="mt-1 text-xs text-muted">
          {now ? formatLongDate(now) : ""}
        </p>
        <p className="mt-4 text-sm">{user?.displayName || "Session locked"}</p>
        {user?.primaryEmail ? <p className="text-[11px] text-faint">{user.primaryEmail}</p> : null}

        {hasPin ? (
          <form
            className="mt-5"
            onSubmit={(e) => {
              e.preventDefault();
              if (pin.length >= 4) void unlock();
            }}
          >
            <input
              ref={inputRef}
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 8))}
              inputMode="numeric"
              autoComplete="off"
              aria-label="Session PIN"
              placeholder="••••"
              className={`w-full rounded-xl border bg-surface-1 px-3 py-2.5 text-center text-lg tracking-[0.5em] outline-none transition-colors ${
                error ? "border-[var(--danger)]" : "border-line focus:border-[var(--accent)]"
              }`}
            />
            <p className={`mt-1.5 h-4 text-[11px] ${error ? "text-danger" : "text-faint"}`}>
              {error ? "That PIN is not right." : "Enter your PIN to unlock"}
            </p>
            <div className="mt-3 flex items-center justify-center gap-2">
              <button
                type="submit"
                disabled={pin.length < 4}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-fg)] disabled:opacity-50"
              >
                <Unlock size={14} /> Unlock
              </button>
              <button
                type="button"
                aria-label="Clear PIN"
                className="grid size-9 place-items-center rounded-xl bg-surface-2 text-muted hover:bg-surface-3"
                onClick={() => setPin((p) => p.slice(0, -1))}
              >
                <Delete size={14} />
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-5 space-y-2">
            <button
              type="button"
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-fg)]"
              onClick={() => useOs.getState().setLocked(false)}
            >
              <Unlock size={14} /> Unlock
            </button>
            <p className="text-[10px] leading-relaxed text-faint">
              Add a 4–8 digit PIN in Settings → Security to require it when you come back.
            </p>
          </div>
        )}

        <button
          type="button"
          className="mt-4 flex w-full items-center justify-center gap-1 text-[11px] text-muted hover:text-fg"
          onClick={() => void signOut("/")}
        >
          <LogOut size={11} /> Sign in as someone else
        </button>
      </div>
    </div>
  );
}
