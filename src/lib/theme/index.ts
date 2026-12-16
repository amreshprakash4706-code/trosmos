/**
 * Theme engine — turns settings into CSS custom properties.
 *
 * Layers: primitives (the theme object) → semantic tokens (`--fg`, `--surface-2`,
 * `--accent`) → component tokens (`--glass-bg`, `--radius-os`). Components read
 * semantic/component tokens only, so a theme change repaints the whole OS with
 * no per-app work.
 *
 * `resolveVars` is pure and isomorphic: the Settings preview, the runtime
 * applier and the contrast audit all call it. `applyTheme` is the browser
 * side-effect and additionally mirrors the resolved vars into localStorage so
 * the inline bootstrap in `__root.tsx` can paint the right theme before React
 * mounts (no flash of wrong theme).
 */
import { alpha, contrast, darken, lighten, mix, parseHex, readableOn } from "./color.ts";
import { THEMES, THEME_BY_ID, themeById, type ThemeDef } from "./themes.ts";

export type Density = "compact" | "comfortable" | "spacious";
export type MotionPreset = "full" | "snappy" | "none";
export type WindowStyle = "glass" | "solid";

export type CustomTheme = {
  id: string;
  name: string;
  /** Base palette the custom theme derives from. */
  base: string;
  accent: string;
  /** 0 = neutral, 1 = heavily tinted surfaces. */
  tintStrength: number;
  radius: number;
  blur: number;
  density: Density;
};

/** The appearance slice of `OsSettings` the engine reads. */
export type AppearanceSettings = {
  theme: string;
  accentColor: string;
  density: Density;
  radius: number;
  blur: number;
  textScale: number;
  fontPair: string;
  monoFont: string;
  windowStyle: WindowStyle;
  dimInactive: boolean;
  motion: MotionPreset;
  animatedWallpaper: boolean;
  customThemes: CustomTheme[];
  autoThemeLight: string;
  autoThemeDark: string;
  themeScheduleEnabled: boolean;
  themeLightAt: string;
  themeDarkAt: string;
};

export const FONT_PAIRS: Array<{ id: string; name: string; sans: string; display: string }> = [
  {
    id: "system",
    name: "System",
    sans: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    display: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI Variable Display", "Segoe UI", Roboto, sans-serif',
  },
  {
    id: "grotesk",
    name: "Grotesk",
    sans: '"Space Grotesk", "Segoe UI Variable Display", "Segoe UI", ui-sans-serif, system-ui, sans-serif',
    display: '"Space Grotesk", "Segoe UI Variable Display", "Segoe UI", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: "humanist",
    name: "Humanist",
    sans: '"Segoe UI", "Noto Sans", "Helvetica Neue", Arial, ui-sans-serif, system-ui, sans-serif',
    display: '"Segoe UI Semibold", "Segoe UI", "Noto Sans", ui-sans-serif, sans-serif',
  },
  {
    id: "geometric",
    name: "Geometric",
    sans: '"Century Gothic", "Futura", "Avenir Next", "Segoe UI", ui-sans-serif, system-ui, sans-serif',
    display: '"Century Gothic", "Avenir Next", "Segoe UI", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: "rounded",
    name: "Rounded",
    sans: '"SF Pro Rounded", "Segoe UI Variable Display", "Nunito", "Varela Round", ui-rounded, system-ui, sans-serif',
    display: '"SF Pro Rounded", "Segoe UI Variable Display", ui-rounded, system-ui, sans-serif',
  },
  {
    id: "mono-ui",
    name: "Monospace",
    sans: 'ui-monospace, "Cascadia Code", "JetBrains Mono", "SFMono-Regular", Consolas, monospace',
    display: 'ui-monospace, "Cascadia Mono", "JetBrains Mono", Consolas, monospace',
  },
];

export const MONO_FONTS: Array<{ id: string; name: string; stack: string }> = [
  { id: "cascadia", name: "Cascadia Code", stack: '"Cascadia Code", "Cascadia Mono", ui-monospace, Consolas, monospace' },
  { id: "jetbrains", name: "JetBrains Mono", stack: '"JetBrains Mono", ui-monospace, "Cascadia Code", Consolas, monospace' },
  { id: "fira", name: "Fira Code", stack: '"Fira Code", ui-monospace, "Cascadia Code", Consolas, monospace' },
  { id: "consolas", name: "Consolas", stack: 'Consolas, "Courier New", ui-monospace, monospace' },
  { id: "system", name: "System mono", stack: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" },
];

const DENSITY: Record<Density, { text: string; gap: string; row: string; pad: string }> = {
  compact: { text: "0.92", gap: "0.25rem", row: "1.9rem", pad: "0.5rem" },
  comfortable: { text: "1", gap: "0.5rem", row: "2.35rem", pad: "0.75rem" },
  spacious: { text: "1.06", gap: "0.75rem", row: "2.85rem", pad: "1rem" },
};

const MOTION: Record<MotionPreset, { fast: string; base: string; slow: string; ease: string; spring: string }> = {
  full: { fast: "120ms", base: "220ms", slow: "380ms", ease: "cubic-bezier(0.22, 1, 0.36, 1)", spring: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
  snappy: { fast: "80ms", base: "130ms", slow: "200ms", ease: "cubic-bezier(0.3, 1, 0.4, 1)", spring: "cubic-bezier(0.4, 1.4, 0.6, 1)" },
  none: { fast: "0.01ms", base: "0.01ms", slow: "0.01ms", ease: "linear", spring: "linear" },
};

function minutesOf(hhmm: string): number {
  const [h, m] = String(hhmm || "07:00").split(":").map((n) => Number.parseInt(n, 10));
  return (Number.isFinite(h) ? h : 7) * 60 + (Number.isFinite(m) ? m : 0);
}

/** Which theme `auto` resolves to right now (schedule-aware). */
export function resolveAutoTheme(settings: Pick<AppearanceSettings, "autoThemeLight" | "autoThemeDark" | "themeScheduleEnabled" | "themeLightAt" | "themeDarkAt">, now = new Date()): string {
  if (settings.themeScheduleEnabled) {
    const mins = now.getHours() * 60 + now.getMinutes();
    const light = minutesOf(settings.themeLightAt);
    const dark = minutesOf(settings.themeDarkAt);
    const isDay = light <= dark ? mins >= light && mins < dark : mins >= light || mins < dark;
    return isDay ? settings.autoThemeLight : settings.autoThemeDark;
  }
  const prefersLight =
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-color-scheme: light)").matches
      : false;
  return prefersLight ? settings.autoThemeLight : settings.autoThemeDark;
}

/** Push a color toward `fg` until it clears `target` contrast against `bg`. */
export function ensureContrast(color: string, bg: string, target: number, fg = "#ffffff"): string {
  if (!parseHex(color) || !parseHex(bg)) return color;
  let out = color;
  for (let i = 0; i < 24 && contrast(out, bg) < target; i += 1) {
    out = mix(out, fg, 0.12);
  }
  return out;
}

/** Compile a user-built theme by deriving a full palette from a shipped base. */
export function compileCustomTheme(custom: CustomTheme): ThemeDef {
  const base = THEME_BY_ID[custom.base] ?? THEMES[0];
  const dark = base.colorScheme === "dark";
  const accent = parseHex(custom.accent) ? custom.accent : base.accent;
  const tintMix = Math.max(0, Math.min(1, custom.tintStrength));
  const toward = dark ? "#ffffff" : "#101828";
  const tintSurface = (s: string, i: number) =>
    tintMix === 0 ? s : mix(s.replace(/rgba?\([^)]*\)/, toward), alpha(accent, 0.35), 0.05 * tintMix * (i + 1));
  return {
    ...base,
    id: `custom:${custom.id}`,
    name: custom.name || "Custom",
    accent,
    fg: dark ? base.fg : mix(base.fg, accent, 0.06 * tintMix),
    surface: [tintSurface(base.surface[0], 0), tintSurface(base.surface[1], 1), tintSurface(base.surface[2], 2)] as ThemeDef["surface"],
    note: `Custom theme based on ${base.name}.`,
  };
}

/** Resolve settings → the concrete theme being painted. */
export function resolveTheme(settings: AppearanceSettings, now = new Date()): ThemeDef {
  const requested = settings.theme === "auto" ? resolveAutoTheme(settings, now) : settings.theme;
  if (requested.startsWith("custom:")) {
    const id = requested.slice("custom:".length);
    const custom = settings.customThemes.find((c) => c.id === id);
    if (custom) return compileCustomTheme(custom);
  }
  return themeById(requested) ?? THEMES[0];
}

export type ResolvedTheme = {
  theme: ThemeDef;
  vars: Record<string, string>;
  scheme: "dark" | "light";
};

/**
 * The full CSS custom-property set for a settings object. Every value is a
 * string so it can go straight into `style.setProperty` or an inline `<style>`.
 */
export function resolveVars(settings: AppearanceSettings, now = new Date()): ResolvedTheme {
  const theme = resolveTheme(settings, now);
  const dark = theme.colorScheme === "dark";
  const accent = parseHex(settings.accentColor) ? settings.accentColor : theme.accent;
  const accentFg = readableOn(accent, "#ffffff", "#0b0d12");
  const accentText = ensureContrast(accent, theme.canvas, 4.5, theme.fg);
  const density = DENSITY[settings.density] ?? DENSITY.comfortable;
  const motion = MOTION[settings.motion] ?? MOTION.full;
  const fontPair = FONT_PAIRS.find((f) => f.id === settings.fontPair) ?? FONT_PAIRS[0];
  const mono = MONO_FONTS.find((f) => f.id === settings.monoFont) ?? MONO_FONTS[0];
  const radius = Math.max(0, Math.min(28, settings.radius));
  const blur = settings.windowStyle === "solid" ? 0 : Math.max(0, Math.min(48, settings.blur));
  const textScale = Math.max(0.8, Math.min(1.5, settings.textScale));
  const glassBg = settings.windowStyle === "solid" ? theme.canvas : theme.glass;

  const dangerText = ensureContrast(theme.danger, theme.canvas, 4.5, theme.fg);
  const successText = ensureContrast(theme.success, theme.canvas, 4.5, theme.fg);
  const warningText = ensureContrast(theme.warning, theme.canvas, 4.5, theme.fg);
  const infoText = ensureContrast(theme.info, theme.canvas, 4.5, theme.fg);

  const vars: Record<string, string> = {
    "--bg-app": theme.bg,
    "--bg-canvas": theme.canvas,
    "--canvas-veil": alpha(theme.canvas, settings.windowStyle === "solid" ? 1 : 0.9),
    "--surface-1": theme.surface[0],
    "--surface-2": theme.surface[1],
    "--surface-3": theme.surface[2],
    "--fg": theme.fg,
    "--fg-muted": theme.fgMuted,
    "--fg-faint": theme.fgFaint,
    "--border": theme.border,
    "--border-strong": theme.borderStrong,

    "--accent": accent,
    "--accent-fg": accentFg,
    "--accent-text": accentText,
    "--accent-hover": dark ? lighten(accent, 0.16) : darken(accent, 0.12),
    "--accent-strong": dark ? lighten(accent, 0.28) : darken(accent, 0.22),
    "--accent-soft": alpha(accent, dark ? 0.18 : 0.14),
    "--accent-faint": alpha(accent, dark ? 0.1 : 0.08),

    "--danger": dangerText,
    "--danger-base": theme.danger,
    "--danger-soft": alpha(theme.danger, 0.16),
    "--success": successText,
    "--success-base": theme.success,
    "--success-soft": alpha(theme.success, 0.16),
    "--warning": warningText,
    "--warning-base": theme.warning,
    "--warning-soft": alpha(theme.warning, 0.16),
    "--info": infoText,
    "--info-base": theme.info,
    "--info-soft": alpha(theme.info, 0.16),

    "--glass-bg": glassBg,
    "--glass-bg-strong": settings.windowStyle === "solid" ? theme.canvas : alpha(mix(theme.canvas, theme.bg, 0.4), 0.9),
    "--glass-border": theme.borderStrong,
    "--blur": `${blur}px`,
    "--shadow-window": dark
      ? `0 ${Math.round(radius / 2 + 18)}px ${Math.round(radius * 2 + 34)}px -18px rgba(0,0,0,0.72), 0 6px 18px -8px rgba(0,0,0,0.5)`
      : `0 ${Math.round(radius / 2 + 14)}px ${Math.round(radius * 2 + 26)}px -20px rgba(15,23,42,0.32), 0 4px 14px -8px rgba(15,23,42,0.18)`,

    "--radius-os": `${radius}px`,
    "--radius-sm": `${Math.max(2, Math.round(radius * 0.4))}px`,
    "--radius-md": `${Math.max(4, Math.round(radius * 0.7))}px`,
    "--radius-lg": `${radius}px`,
    "--radius-xl": `${Math.round(radius * 1.5)}px`,

    "--density-text": density.text,
    "--density-gap": density.gap,
    "--density-row": density.row,
    "--density-pad": density.pad,

    "--dur-fast": motion.fast,
    "--dur-base": motion.base,
    "--dur-slow": motion.slow,
    "--ease": motion.ease,
    "--ease-spring": motion.spring,

    "--font-sans": fontPair.sans,
    "--font-display": fontPair.display,
    "--font-mono": mono.stack,
    "--text-scale": String(textScale),

    "--tint-1": theme.tint[0],
    "--tint-2": theme.tint[1],
    "--tint-3": theme.tint[2],

    "--syntax-kw": theme.syntax.kw,
    "--syntax-str": theme.syntax.str,
    "--syntax-num": theme.syntax.num,
    "--syntax-cmt": theme.syntax.cmt,
    "--syntax-ident": theme.syntax.ident,
    "--syntax-fn": theme.syntax.fn,
    "--syntax-type": theme.syntax.type,
    "--syntax-attr": theme.syntax.attr,
    "--syntax-op": theme.syntax.op,
    "--syntax-punct": theme.syntax.punct,

    "--anim-wallpaper": settings.animatedWallpaper ? "1" : "0",
    "--dim-inactive": settings.dimInactive ? "0.9" : "1",
  };

  theme.ansi.forEach((c, i) => {
    vars[`--ansi-${i}`] = c;
  });
  theme.chart.forEach((c, i) => {
    vars[`--chart-${i + 1}`] = c;
  });

  return { theme, vars, scheme: theme.colorScheme };
}

export const THEME_STORAGE_KEY = "trosmos.appearance.v1";

/** Browser: paint a theme and mirror it for the pre-paint bootstrap. */
export function applyTheme(settings: AppearanceSettings, now = new Date()): ResolvedTheme {
  const resolved = resolveVars(settings, now);
  if (typeof document === "undefined") return resolved;
  const root = document.documentElement;
  for (const [key, value] of Object.entries(resolved.vars)) root.style.setProperty(key, value);
  root.dataset.theme = resolved.theme.id;
  root.dataset.scheme = resolved.scheme;
  root.style.colorScheme = resolved.scheme;
  root.dataset.motion = settings.motion;
  root.classList.toggle("theme-light", resolved.scheme === "light");
  root.classList.toggle("dim-inactive", settings.dimInactive);
  root.classList.toggle("wallpaper-paused", !settings.animatedWallpaper);
  root.classList.toggle("reduce-motion", settings.motion === "none");
  try {
    window.localStorage.setItem(
      THEME_STORAGE_KEY,
      JSON.stringify({
        id: resolved.theme.id,
        scheme: resolved.scheme,
        vars: resolved.vars,
        motion: settings.motion,
        animated: settings.animatedWallpaper,
        dim: settings.dimInactive,
      }),
    );
  } catch {
    /* private mode — the theme still applies for this page */
  }
  return resolved;
}

/** Contrast report used by Settings and the audit test. */
export function themeContrastReport(settings: AppearanceSettings) {
  const { theme } = resolveVars(settings);
  const accent = parseHex(settings.accentColor) ? settings.accentColor : theme.accent;
  return {
    theme,
    rows: [
      { label: "Body text on window", fg: theme.fg, bg: theme.canvas, required: 4.5 },
      { label: "Muted text on window", fg: theme.fgMuted, bg: theme.canvas, required: 3 },
      { label: "Body text on desktop", fg: theme.fg, bg: theme.bg, required: 4.5 },
      { label: "Accent label", fg: readableOn(accent, "#ffffff", "#0b0d12"), bg: accent, required: 4.5 },
      { label: "Accent text on window", fg: ensureContrast(accent, theme.canvas, 4.5, theme.fg), bg: theme.canvas, required: 4.5 },
    ].map((r) => ({ ...r, ratio: Number(contrast(r.fg, r.bg).toFixed(2)) })),
  };
}

export { THEMES, THEME_BY_ID, themeById };
export type { ThemeDef };
