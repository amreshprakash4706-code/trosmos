/**
 * Color math for the theme engine — pure, dependency-free, isomorphic.
 *
 * The theme system needs to derive a whole tonal scale from one accent color and
 * to prove WCAG contrast before a theme ships. Both operations live here so the
 * Settings UI, the runtime applier and the contrast audit test all agree.
 */

export type Rgb = { r: number; g: number; b: number };

const HEX_RE = /^#?([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

/** Parse `#rgb`, `#rrggbb` or `#rrggbbaa` into channels. Null when unparseable. */
export function parseHex(input: string): Rgb | null {
  const m = HEX_RE.exec(String(input ?? "").trim());
  if (!m) return null;
  let hex = m[1];
  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((c) => c + c)
      .join("");
  }
  return {
    r: Number.parseInt(hex.slice(0, 2), 16),
    g: Number.parseInt(hex.slice(2, 4), 16),
    b: Number.parseInt(hex.slice(4, 6), 16),
  };
}

export function toHex({ r, g, b }: Rgb): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((n) => n.toString(16).padStart(2, "0"))
      .join("")
  );
}

export function rgba({ r, g, b }: Rgb, alpha: number): string {
  const a = Math.max(0, Math.min(1, alpha));
  return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${Number(a.toFixed(3))})`;
}

/** Mix two colors in sRGB space. `t` = 0 returns `a`, 1 returns `b`. */
export function mix(a: string, b: string, t: number): string {
  const ca = parseHex(a);
  const cb = parseHex(b);
  if (!ca || !cb) return a;
  const k = Math.max(0, Math.min(1, t));
  return toHex({
    r: ca.r + (cb.r - ca.r) * k,
    g: ca.g + (cb.g - ca.g) * k,
    b: ca.b + (cb.b - ca.b) * k,
  });
}

/** Lighten toward white (`amount` 0..1). */
export function lighten(hex: string, amount: number): string {
  return mix(hex, "#ffffff", amount);
}

/** Darken toward black (`amount` 0..1). */
export function darken(hex: string, amount: number): string {
  return mix(hex, "#000000", amount);
}

/** `rgba()` string for a hex color at a given alpha — used for tinted surfaces. */
export function alpha(hex: string, a: number): string {
  const c = parseHex(hex);
  return c ? rgba(c, a) : hex;
}

/** WCAG 2.x relative luminance of an sRGB color. */
export function luminance(hex: string): number {
  const c = parseHex(hex);
  if (!c) return 0;
  const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(c.r) + 0.7152 * channel(c.g) + 0.0722 * channel(c.b);
}

/** WCAG contrast ratio between two opaque colors (1..21). */
export function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

/** Round to one decimal for display. */
export function contrastLabel(a: string, b: string): string {
  return `${contrast(a, b).toFixed(2)}:1`;
}

/**
 * Pick the foreground that reads best on `background` (white-ish or near-black),
 * returning a value that always clears AA for body text when possible.
 */
export function readableOn(background: string, light = "#ffffff", dark = "#0b0d12"): string {
  return contrast(background, light) >= contrast(background, dark) ? light : dark;
}

export type ContrastIssue = { pair: string; ratio: number; required: number };

/**
 * Audit a resolved theme's critical pairs. `body` text needs 4.5:1, large/UI
 * text 3:1. Returns only failures, so an empty array means "ships".
 */
export function auditContrast(input: {
  fg: string;
  fgMuted: string;
  canvas: string;
  bg: string;
  accent: string;
  accentFg: string;
  danger: string;
  success: string;
  warning: string;
}): ContrastIssue[] {
  const checks: Array<[string, string, string, number]> = [
    ["body text on window", input.fg, input.canvas, 4.5],
    ["muted text on window", input.fgMuted, input.canvas, 3],
    ["body text on desktop", input.fg, input.bg, 4.5],
    ["accent label", input.accentFg, input.accent, 4.5],
    ["danger label", input.danger, input.canvas, 3],
    ["success label", input.success, input.canvas, 3],
    ["warning label", input.warning, input.canvas, 3],
  ];
  const issues: ContrastIssue[] = [];
  for (const [pair, fg, bg, required] of checks) {
    const ratio = contrast(fg, bg);
    if (ratio + 0.001 < required) issues.push({ pair, ratio: Number(ratio.toFixed(2)), required });
  }
  return issues;
}
