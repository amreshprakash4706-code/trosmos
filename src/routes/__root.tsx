import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { ServiceWorkerRegistrar } from "@/components/service-worker-registrar";
import { OS_VERSION } from "@/lib/trosmos/core";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import appCss from "../styles.css?url";

const APP_NAME = `Trosmos OS ${OS_VERSION}`;

/**
 * Pre-paint theme bootstrap.
 *
 * `applyTheme` mirrors the resolved CSS custom properties into localStorage, so
 * this tiny inline script can repaint the correct theme before the first frame —
 * no flash of the default dark theme when a user picked Daylight, Sepia or a
 * custom palette. It is intentionally dependency-free and defensive: a missing
 * or corrupt mirror just leaves the static :root fallbacks in place.
 */
const THEME_BOOTSTRAP = `(function(){try{
var raw=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
if(!raw)return;
var t=JSON.parse(raw);
var r=document.documentElement;
if(t&&t.vars){for(var k in t.vars){if(Object.prototype.hasOwnProperty.call(t.vars,k))r.style.setProperty(k,t.vars[k]);}}
if(t&&t.id)r.dataset.theme=t.id;
var scheme=(t&&t.scheme)==="light"?"light":"dark";
r.dataset.scheme=scheme;
r.style.colorScheme=scheme;
r.dataset.motion=(t&&t.motion)||"full";
if(scheme==="light")r.classList.add("theme-light");
if(t&&t.animated===false)r.classList.add("wallpaper-paused");
if(t&&t.dim===false)r.classList.remove("dim-inactive");
}catch(e){}})();`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content",
      },
      { title: APP_NAME },
      { name: "color-scheme", content: "dark light" },
      { name: "theme-color", content: "#08090D" },
      {
        name: "description",
        content:
          "Trosmos OS — a browser operating system with a real filesystem, a window manager, notes, tasks, calendar, terminal and a gated AI copilot.",
      },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
      }),
  );
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        {/* Must run before the body paints so the stored theme is on screen frame 1. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />
      </head>
      <body>
        <PreviewHostBridge />
        <ServiceWorkerRegistrar />
        <QueryClientProvider client={client}>
          <AuthProvider>
            <Outlet />
          </AuthProvider>
        </QueryClientProvider>
        <Scripts />
      </body>
    </html>
  );
}
