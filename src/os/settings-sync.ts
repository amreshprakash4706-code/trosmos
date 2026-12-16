import { setSettingsFn } from "@/lib/trosmos/api";
import type { OsSettings } from "@/lib/trosmos/core";
import { useOs } from "./store";

/**
 * One write path for settings.
 *
 * Every surface (Settings, the menu bar, the command palette, extensions) calls
 * `patchSettings`, which repaints the OS immediately and coalesces the network
 * write, so rapid slider drags cost one request instead of thirty. The server
 * response is authoritative and replaces the optimistic value.
 */

let pending: Partial<OsSettings> = {};
let timer: ReturnType<typeof setTimeout> | null = null;
let inflight = false;

async function flush() {
  if (inflight) return;
  const patch = pending;
  pending = {};
  if (Object.keys(patch).length === 0) return;
  inflight = true;
  try {
    const saved = (await setSettingsFn({ data: patch })) as unknown as OsSettings;
    if (saved && typeof saved === "object") useOs.getState().setSettings(saved);
  } catch (err) {
    // Keep the optimistic value (the UI stays usable) and try once more later.
    pending = { ...patch, ...pending };
    if (typeof console !== "undefined") console.warn("Trosmos: settings not saved yet", err);
    timer = setTimeout(() => void flush(), 4000);
  } finally {
    inflight = false;
  }
}

export function patchSettings(patch: Partial<OsSettings>, opts: { immediate?: boolean } = {}) {
  const next = { ...useOs.getState().settings, ...patch };
  useOs.getState().setSettings(next);
  pending = { ...pending, ...patch };
  if (timer) clearTimeout(timer);
  if (opts.immediate) {
    void flush();
  } else {
    timer = setTimeout(() => void flush(), 350);
  }
}

export function flushSettings() {
  if (timer) clearTimeout(timer);
  void flush();
}

if (typeof window !== "undefined") {
  // Scriptable surface, documented in docs/APP_SDK.md alongside `window.trosmos`.
  (window as unknown as { trosmosSettings?: typeof patchSettings }).trosmosSettings = patchSettings;
}
