import { useEffect } from "react";
import { applyTheme, resolveAutoTheme } from "@/lib/theme";
import { useOs } from "./store";

/**
 * Keeps the DOM in sync with the appearance settings.
 *
 * Re-applies when settings change, when the OS colour preference flips (for
 * `auto`), on a one-minute tick so a sunrise/sunset schedule lands on time, and
 * marks the document hidden so wallpapers stop animating in a background tab.
 */
export function useThemeSync() {
  const settings = useOs((s) => s.settings);
  const hydrated = useOs((s) => s.hydrated);

  useEffect(() => {
    // Never paint defaults over the pre-paint mirror; wait for the real settings.
    if (!hydrated) return;
    applyTheme(settings);
  }, [settings, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => {
      const live = useOs.getState().settings;
      if (live.theme !== "auto" || live.themeScheduleEnabled) return;
      applyTheme(live);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [hydrated]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const tick = () => {
      const live = useOs.getState().settings;
      if (live.theme !== "auto" || !live.themeScheduleEnabled) return;
      const next = resolveAutoTheme(live);
      const root = document.documentElement;
      if (root.dataset.theme !== next) applyTheme(live);
    };
    const id = window.setInterval(tick, 60_000);
    const onVisible = () => {
      document.documentElement.classList.toggle("tab-hidden", document.hidden);
      tick();
    };
    document.addEventListener("visibilitychange", onVisible);
    onVisible();
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  // Reflect the accessibility toggles that are not part of the theme vars.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("large-pointer", settings.largePointer);
    root.classList.toggle("high-contrast", settings.highContrast);
    root.classList.toggle("reduce-motion", settings.reduceMotion || settings.motion === "none");
  }, [settings.largePointer, settings.highContrast, settings.reduceMotion, settings.motion]);
}
