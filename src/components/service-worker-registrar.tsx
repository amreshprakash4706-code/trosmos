import { useCallback, useEffect, useState } from "react";

/**
 * Registers `/sw.js` in production builds and surfaces the standard
 * "new version ready" prompt when an updated worker is waiting.
 * Dev builds skip registration entirely so Vite HMR is never shadowed
 * by a stale cached module.
 */
export function ServiceWorkerRegistrar() {
  const [waiting, setWaiting] = useState(false);
  const [reloadArmed, setReloadArmed] = useState(false);

  const applyUpdate = useCallback(() => {
    if (!("serviceWorker" in navigator)) return;
    setReloadArmed(true);
    void navigator.serviceWorker.getRegistration().then((reg) => {
      reg?.waiting?.postMessage({ type: "SKIP_WAITING" });
    });
  }, []);

  useEffect(() => {
    if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return undefined;
    let cancelled = false;

    const onControllerChange = () => {
      if (reloadArmed) window.location.reload();
    };
    navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);

    void navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .then((reg) => {
        if (cancelled) return;
        if (reg.waiting) setWaiting(true);
        reg.addEventListener("updatefound", () => {
          const worker = reg.installing;
          if (!worker) return;
          worker.addEventListener("statechange", () => {
            if (worker.state === "installed" && navigator.serviceWorker.controller) {
              setWaiting(true);
            }
          });
        });
      })
      .catch(() => {
        // Registration failure (unsupported browser, blocked SW) leaves the
        // app fully functional online — it only loses the offline shell.
      });

    return () => {
      cancelled = true;
      navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
    };
  }, [reloadArmed]);

  if (!waiting) return null;
  return (
    <div
      role="alert"
      className="fixed inset-x-0 bottom-24 z-[120] mx-auto flex w-[min(92vw,28rem)] items-center gap-3 rounded-2xl border border-line bg-surface-2 px-4 py-3 text-sm shadow-2xl sm:bottom-6"
    >
      <span className="min-w-0 flex-1">
        A new Trosmos OS version is ready.
      </span>
      <button
        type="button"
        onClick={applyUpdate}
        className="shrink-0 cursor-pointer rounded-lg bg-[var(--accent)] px-3 py-1.5 font-medium text-white"
      >
        Reload to update
      </button>
      <button
        type="button"
        onClick={() => setWaiting(false)}
        className="shrink-0 cursor-pointer rounded-lg px-2 py-1.5 text-muted hover:bg-surface-1"
        aria-label="Dismiss update notice"
      >
        Later
      </button>
    </div>
  );
}
