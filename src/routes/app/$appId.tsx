import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { DesktopShell } from "@/os/Desktop";
import { HomeGate } from "@/os/HomeGate";
import { useOs } from "@/os/store";
import { APP_BY_ID } from "@/lib/trosmos/catalog";
import { Empty } from "@/apps/ui";

export const Route = createFileRoute("/app/$appId")({
  validateSearch: (search: Record<string, unknown>) => ({
    path: typeof search.path === "string" && search.path.length <= 1024 ? search.path : undefined,
  }),
  component: AppDeepLink,
});

/**
 * Deep link into a Trosmos app, e.g. `/app/files?path=/Home/Documents`
 * or `/app/settings`. Unknown apps get a real not-found state instead of
 * a silently blank desktop.
 */
function AppDeepLink() {
  const { appId } = Route.useParams();
  const { path } = Route.useSearch();
  const opened = useRef<string | null>(null);
  const known = Boolean(APP_BY_ID[appId]);
  // Wait for the desktop boot to finish restoring the saved layout:
  // opening earlier races `hydrateLayout` and the window is clobbered.
  // `layoutReady` only flips true inside DesktopShell, which itself only
  // mounts for a signed-in user, so this also implies authentication.
  const layoutReady = useOs((s) => s.layoutReady);

  useEffect(() => {
    if (!known || !layoutReady || opened.current === appId) return;
    opened.current = appId;
    useOs.getState().openApp(appId, path ? { path } : undefined);
  }, [appId, known, path, layoutReady]);

  if (!known) {
    return (
      <HomeGate>
        <main className="grid min-h-screen place-items-center px-6">
          <div className="w-full max-w-sm space-y-4 text-center">
            <Empty title="No such app" body={`Trosmos has no app called “${appId}”.`} />
            <Link to="/" className="text-sm underline underline-offset-4">
              Back to your desktop
            </Link>
          </div>
        </main>
      </HomeGate>
    );
  }

  return (
    <HomeGate>
      <DesktopShell />
    </HomeGate>
  );
}
