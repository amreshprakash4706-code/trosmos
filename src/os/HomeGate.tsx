import type { ReactNode } from "react";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { LockScreen } from "@/os/LockScreen";
import { TrosmosMark } from "@/os/Logo";
import { Wallpaper } from "@/os/Wallpaper";
import { OS_VERSION } from "@/lib/trosmos/core";

/** Boot splash shown while the signed-in session resolves. */
export function BootSplash() {
  return (
    <main className="relative grid min-h-screen place-items-center px-6">
      <Wallpaper id="aurora" dim={0.22} />
      <div className="glass-strong relative z-10 w-full max-w-sm rounded-3xl p-8 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-line bg-surface-1">
          <TrosmosMark size={26} />
        </span>
        <h1 className="mt-4 font-display text-2xl">Trosmos OS</h1>
        <p className="mt-1 text-sm text-muted">Starting your workspace · {OS_VERSION}</p>
        <div className="mx-auto mt-5 h-1 w-32 overflow-hidden rounded-full bg-surface-2">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-[var(--accent)]" />
        </div>
      </div>
    </main>
  );
}

/**
 * Render `children` only for a signed-in user; resolve the session first,
 * otherwise show the lock/sign-in screen. Shared by `/`, `/app/$appId`
 * and `/share/$token` so deep links behave exactly like the front door.
 */
export function HomeGate({ children }: { children: ReactNode }) {
  const { user, isPending } = useCurrentUserState();
  if (isPending) return <BootSplash />;
  if (!user) return <LockScreen />;
  return <>{children}</>;
}
