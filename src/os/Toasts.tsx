import { useEffect } from "react";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import { useOs, type Toast } from "./store";

const ICONS = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: XCircle,
} as const;

const TONE = {
  info: "text-info",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
} as const;

const LIFETIME_MS = 6000;

function ToastCard({ toast }: { toast: Toast }) {
  const dismiss = useOs((s) => s.dismissToast);
  const Icon = ICONS[toast.kind ?? "info"];

  useEffect(() => {
    const id = window.setTimeout(() => dismiss(toast.id), LIFETIME_MS);
    return () => window.clearTimeout(id);
  }, [dismiss, toast.id]);

  return (
    <div
      className="glass pointer-events-auto flex w-[min(22rem,calc(100vw-2rem))] items-start gap-2.5 rounded-xl px-3 py-2.5 shadow-[var(--shadow-window)]"
      role="status"
    >
      <Icon size={15} className={`mt-0.5 shrink-0 ${TONE[toast.kind ?? "info"]}`} aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-medium leading-snug text-fg">{toast.title}</p>
        {toast.body ? <p className="mt-0.5 text-xs leading-snug text-muted">{toast.body}</p> : null}
      </div>
      <button
        type="button"
        onClick={() => dismiss(toast.id)}
        aria-label="Dismiss message"
        className="shrink-0 rounded-md p-1 text-faint transition-colors hover:bg-surface-2 hover:text-fg"
      >
        <X size={13} />
      </button>
    </div>
  );
}

/** Shell-level transient messages, stacked above the dock. */
export function Toasts() {
  const toasts = useOs((s) => s.toasts);
  const locked = useOs((s) => s.locked);
  if (locked || !toasts.length) return null;
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-[calc(env(safe-area-inset-bottom,0px)+4.75rem)] z-[60] flex flex-col items-center gap-2 px-4 sm:bottom-24"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <ToastCard key={toast.id} toast={toast} />
      ))}
    </div>
  );
}
