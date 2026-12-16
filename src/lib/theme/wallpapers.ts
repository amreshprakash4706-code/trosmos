/**
 * Procedural wallpaper catalog.
 *
 * Every wallpaper is pure CSS built from the active theme's tint variables, so
 * they repaint with the theme and need no image assets or network requests.
 * `animated` ones freeze under reduce-motion, when the tab is hidden, and on
 * battery saver (see `Wallpaper` in the shell).
 */

export type WallpaperDef = {
  id: string;
  name: string;
  /** Short description shown under the swatch. */
  note: string;
  animated: boolean;
  /** Dark themes look better with a dimming overlay tuned per wallpaper. */
  dim: number;
};

export const WALLPAPERS: WallpaperDef[] = [
  { id: "aurora", name: "Aurora", note: "Slow-moving northern light", animated: true, dim: 0.18 },
  { id: "nebula", name: "Nebula", note: "Deep-space gas clouds", animated: false, dim: 0.16 },
  { id: "dusk", name: "Dusk", note: "Sunset horizon", animated: false, dim: 0.14 },
  { id: "void", name: "Void", note: "Near-black, almost plain", animated: false, dim: 0.06 },
  { id: "deep-field", name: "Deep Field", note: "Starfield over black", animated: true, dim: 0.12 },
  { id: "mesh", name: "Soft Mesh", note: "Amorphous pastel blobs", animated: true, dim: 0.1 },
  { id: "grid", name: "Grid", note: "Perspective floor grid", animated: false, dim: 0.2 },
  { id: "waves", name: "Waves", note: "Layered flowing bands", animated: true, dim: 0.12 },
  { id: "bokeh", name: "Bokeh", note: "Out-of-focus highlights", animated: false, dim: 0.1 },
  { id: "prism", name: "Prism", note: "Refracted colour bands", animated: false, dim: 0.16 },
  { id: "dune", name: "Dune", note: "Banded desert strata", animated: false, dim: 0.12 },
  { id: "horizon", name: "Horizon", note: "Glow at the edge of the world", animated: true, dim: 0.14 },
  { id: "circuit", name: "Circuit", note: "Fine technical lattice", animated: false, dim: 0.18 },
  { id: "paper", name: "Paper", note: "Aged fibre for light themes", animated: false, dim: 0.02 },
];

export const WALLPAPER_IDS = WALLPAPERS.map((w) => w.id);

export function wallpaperById(id: string | null | undefined): WallpaperDef {
  return WALLPAPERS.find((w) => w.id === id) ?? WALLPAPERS[0];
}
