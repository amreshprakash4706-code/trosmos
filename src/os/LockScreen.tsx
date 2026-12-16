import { useEffect, useState } from "react";
import { ArrowRight, KeyRound, Loader2, ShieldCheck } from "lucide-react";
import { GROK_PROVIDERS, authClient, authEnabled, signIn } from "@/lib/auth/client";
import { OS_VERSION, formatClock, formatLongDate } from "@/lib/trosmos/core";
import { TrosmosMark } from "./Logo";
import { Wallpaper } from "./Wallpaper";

/**
 * The front door.
 *
 * A full-bleed wallpaper, the live clock, and one glass panel: providers first,
 * then email/password. Errors are inline and specific, the submit button shows
 * real progress, and the whole screen inherits the active theme tokens so a user
 * who picked Daylight sees a light sign-in page before they even sign in.
 */
export function LockScreen({ title = "Trosmos OS" }: { title?: string }) {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  async function onEmail(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      if (mode === "up") {
        const res = await authClient.signUp.email({ email, password, name: name || email.split("@")[0] });
        if (res.error) throw new Error(res.error.message || "Could not create the account");
      } else {
        const res = await authClient.signIn.email({ email, password });
        if (res.error) throw new Error(res.error.message || "That email and password did not match");
      }
      window.location.assign("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-4 py-10">
      <Wallpaper id="aurora" dim={0.2} />

      <div className="relative z-10 grid w-full max-w-4xl items-center gap-10 md:grid-cols-[1.1fr_1fr]">
        <section className="hidden md:block">
          <div className="flex items-center gap-2 text-muted">
            <TrosmosMark size={18} />
            <span className="font-display text-sm tracking-wide">{title}</span>
          </div>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight">
            Your workspace,
            <br />
            in the browser.
          </h1>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Files, notes, tasks, calendar, terminal and a gated AI copilot — all in one window manager that
            remembers exactly where you left off.
          </p>
          <div className="mt-8 flex items-baseline gap-3">
            <span className="font-display text-4xl font-semibold tabular-nums">
              {now ? formatClock(now, "24h") : "--:--"}
            </span>
            <span className="text-sm text-muted">
              {now ? formatLongDate(now) : ""}
            </span>
          </div>
        </section>

        <section className="glass-strong w-full rounded-3xl p-6 shadow-2xl sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl border border-line bg-surface-1">
              <TrosmosMark size={20} />
            </span>
            <div className="min-w-0">
              <h1 className="font-display text-xl leading-tight">{title}</h1>
              <p className="text-xs text-faint">Version {OS_VERSION} · sign in to continue</p>
            </div>
          </div>

          {authEnabled ? (
            <div className="space-y-2">
              {GROK_PROVIDERS.map((p) => (
                <button
                  key={p.providerId}
                  type="button"
                  disabled={busy}
                  onClick={() => signIn(p.providerId, { callbackURL: "/" })}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface-1 px-4 py-2.5 text-sm transition-colors hover:bg-surface-2 disabled:opacity-60"
                >
                  Continue with {p.label}
                </button>
              ))}
            </div>
          ) : (
            <p className="rounded-xl bg-surface-1 px-4 py-3 text-sm text-muted">
              Accounts are disabled in this build — open the app to use the shared workspace.
            </p>
          )}

          <div className="my-5 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-faint">
            <span className="h-px flex-1 bg-[var(--border)]" />
            or use email
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>

          <form className="space-y-2.5" onSubmit={onEmail}>
            {mode === "up" ? (
              <label className="block">
                <span className="sr-only">Display name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Display name"
                  autoComplete="name"
                  className="w-full rounded-xl border border-line bg-surface-1 px-3 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                />
              </label>
            ) : null}
            <label className="block">
              <span className="sr-only">Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                autoComplete="email"
                className="w-full rounded-xl border border-line bg-surface-1 px-3 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
              />
            </label>
            <label className="block">
              <span className="sr-only">Password</span>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password (8+ characters)"
                autoComplete={mode === "up" ? "new-password" : "current-password"}
                className="w-full rounded-xl border border-line bg-surface-1 px-3 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
              />
            </label>
            {error ? (
              <p role="alert" className="rounded-lg bg-danger-soft px-3 py-2 text-xs text-danger">
                {error}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={busy}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-95 disabled:opacity-70"
            >
              {busy ? <Loader2 size={15} className="animate-spin" /> : mode === "up" ? <ShieldCheck size={15} /> : <KeyRound size={15} />}
              {busy ? "Working…" : mode === "up" ? "Create account" : "Sign in"}
            </button>
          </form>

          <button
            type="button"
            className="mt-4 flex w-full items-center justify-center gap-1 text-xs text-muted hover:text-fg"
            onClick={() => {
              setError(null);
              setMode(mode === "in" ? "up" : "in");
            }}
          >
            {mode === "in" ? "New here? Create an account" : "Already have an account? Sign in"}
            <ArrowRight size={12} />
          </button>

          <p className="mt-6 text-center text-[10px] leading-relaxed text-faint">
            Sessions are per-account. Your files, notes and window layout are private to you.
          </p>
        </section>
      </div>
    </main>
  );
}
