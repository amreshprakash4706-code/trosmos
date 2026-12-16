/**
 * Trosmos OS service worker — offline app shell (A7 / W11).
 *
 * Scope is deliberately narrow and honest: this caches the *shell* (the
 * HTML entry, JS/CSS assets and icons) so Trosmos reloads offline and
 * shows the sign-in/boot screens instead of a browser error page. It
 * never caches API or server-function traffic — that data is per-user,
 * and caching it in Cache Storage would leak one user's workspace into
 * the next sign-in on a shared browser. Core apps already have their own
 * IndexedDB queue for offline edits; live data still needs the server.
 *
 * Bump CACHE_VERSION whenever this file's behaviour changes.
 */
const CACHE_VERSION = "trosmos-shell-v2";
const SHELL_CACHE = CACHE_VERSION;
const PRECACHE = ["/", "/favicon.svg", "/icon-192.png", "/icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      // One missing precache entry must not fail the whole install.
      await Promise.allSettled(PRECACHE.map((url) => cache.add(url)));
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => name.startsWith("trosmos-") && name !== SHELL_CACHE)
          .map((name) => caches.delete(name)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

function isStaticAsset(url) {
  return (
    url.pathname.startsWith("/assets/") ||
    /\.(?:css|js|mjs|png|jpe?g|svg|ico|webp|woff2?|webmanifest)$/i.test(url.pathname)
  );
}

function isNeverCache(url) {
  return (
    url.pathname.startsWith("/api/") ||
    url.pathname.includes("_serverFn") ||
    url.pathname.includes("_server") ||
    url.pathname.startsWith("/auth/")
  );
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }
  if (url.origin !== self.location.origin) return; // e.g. Atlas embeds
  if (isNeverCache(url)) return;

  // Navigations: network-first so deploys land immediately, cached shell
  // as the offline fallback.
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetch(request);
          const cache = await caches.open(SHELL_CACHE);
          void cache.put("/", fresh.clone());
          return fresh;
        } catch {
          const cached = await caches.match("/");
          if (cached) return cached;
          return new Response(
            "<!doctype html><title>Trosmos OS — offline</title><body style=\"font-family:system-ui;padding:2rem\">Trosmos OS is offline and its shell has not been cached on this device yet. Reconnect once, then reload.</body>",
            { status: 503, headers: { "content-type": "text/html; charset=utf-8" } },
          );
        }
      })(),
    );
    return;
  }

  // Static assets: cache-first with runtime fill.
  if (isStaticAsset(url)) {
    event.respondWith(
      (async () => {
        const hit = await caches.match(request);
        if (hit) return hit;
        const fresh = await fetch(request);
        if (fresh.ok) {
          const cache = await caches.open(SHELL_CACHE);
          void cache.put(request, fresh.clone());
        }
        return fresh;
      })(),
    );
  }
  // Everything else (data GETs included) goes straight to the network.
});
