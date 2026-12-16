import { wallpaperById } from "@/lib/theme/wallpapers";

/**
 * The desktop backdrop. `background` is a pure-CSS class from `styles.css`, so
 * wallpapers inherit the active theme's tints and need no image requests.
 * `--wp-dim` tunes the scrim per wallpaper so text stays readable.
 */
export function Wallpaper({ id, dim, imageUrl }: { id: string; dim?: number; imageUrl?: string | null }) {
  const def = wallpaperById(id);
  const scrim = typeof dim === "number" ? dim : def.dim;
  if (imageUrl) {
    return (
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{ backgroundColor: "var(--bg-app)", backgroundImage: `url(${imageUrl})` }}
      >
        <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.28)" }} />
      </div>
    );
  }
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 wallpaper wallpaper-${def.id}`}
      style={{ ["--wp-dim" as string]: String(scrim) }}
    />
  );
}
