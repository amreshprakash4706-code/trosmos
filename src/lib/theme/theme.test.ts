import test from "node:test";
import assert from "node:assert/strict";
import { contrast, mix, parseHex, readableOn } from "./color.ts";
import { THEMES, LEGACY_THEME_IDS, themeById } from "./themes.ts";
import { resolveVars, resolveAutoTheme, compileCustomTheme, ensureContrast, FONT_PAIRS, MONO_FONTS } from "./index.ts";
import type { AppearanceSettings } from "./index.ts";

const BASE: AppearanceSettings = {
  theme: "midnight",
  accentColor: "#3b82f6",
  density: "comfortable",
  radius: 16,
  blur: 28,
  textScale: 1,
  fontPair: "system",
  monoFont: "cascadia",
  windowStyle: "glass",
  dimInactive: true,
  motion: "full",
  animatedWallpaper: true,
  customThemes: [],
  autoThemeLight: "daylight",
  autoThemeDark: "midnight",
  themeScheduleEnabled: false,
  themeLightAt: "07:00",
  themeDarkAt: "19:30",
};

test("color math is sane", () => {
  assert.equal(contrast("#000000", "#ffffff").toFixed(2), "21.00");
  assert.equal(contrast("#777777", "#777777"), 1);
  assert.equal(mix("#000000", "#ffffff", 0.5), "#808080");
  assert.deepEqual(parseHex("#0af"), { r: 0, g: 170, b: 255 });
  assert.equal(parseHex("nope"), null);
  assert.equal(readableOn("#111111"), "#ffffff");
});

test("every shipped theme clears its contrast targets", () => {
  const failures: string[] = [];
  for (const theme of THEMES) {
    const checks: Array<[string, string, string, number]> = [
      ["fg/canvas", theme.fg, theme.canvas, 4.5],
      ["fg/bg", theme.fg, theme.bg, 4.5],
      ["fgMuted/canvas", theme.fgMuted, theme.canvas, 3],
      ["fgFaint/canvas", theme.fgFaint, theme.canvas, 2],
      ["accentFg/accent", readableOn(theme.accent), theme.accent, 4.5],
    ];
    for (const [label, fg, bg, min] of checks) {
      const ratio = contrast(fg, bg);
      if (ratio + 0.001 < min) failures.push(`${theme.id} ${label} ${ratio.toFixed(2)} < ${min}`);
    }
  }
  assert.deepEqual(failures, []);
});

test("resolveVars emits every token the stylesheet consumes", () => {
  const required = [
    "--bg-app",
    "--bg-canvas",
    "--surface-1",
    "--surface-2",
    "--surface-3",
    "--fg",
    "--fg-muted",
    "--fg-faint",
    "--border",
    "--accent",
    "--accent-fg",
    "--accent-soft",
    "--danger",
    "--success",
    "--warning",
    "--glass-bg",
    "--radius-os",
    "--blur",
    "--font-sans",
    "--syntax-kw",
    "--chart-1",
    "--ansi-0",
    "--ansi-15",
    "--tint-1",
  ];
  for (const theme of THEMES) {
    const { vars, scheme } = resolveVars({ ...BASE, theme: theme.id });
    for (const token of required) {
      assert.ok(vars[token], `${theme.id} missing ${token}`);
    }
    assert.equal(scheme, theme.colorScheme);
    assert.equal(vars["--bg-canvas"], theme.canvas);
  }
});

test("light themes resolve to the light scheme", () => {
  const { scheme, vars } = resolveVars({ ...BASE, theme: "daylight" });
  assert.equal(scheme, "light");
  assert.equal(vars["--bg-canvas"], "#fbfcfe");
});

test("legacy v5.1 theme ids upgrade losslessly", () => {
  assert.equal(themeById("dark")?.id, LEGACY_THEME_IDS.dark);
  assert.equal(themeById("light")?.id, LEGACY_THEME_IDS.light);
  assert.equal(themeById("nonexistent"), undefined);
  // Unknown ids still resolve to a usable palette at the engine level.
  assert.equal(resolveVars({ ...BASE, theme: "nonexistent" }).theme.id, THEMES[0].id);
});

test("auto theme follows a schedule", () => {
  const schedule = { ...BASE, themeScheduleEnabled: true, themeLightAt: "07:00", themeDarkAt: "19:30" };
  const morning = new Date(2026, 0, 1, 9, 0, 0);
  const night = new Date(2026, 0, 1, 22, 0, 0);
  assert.equal(resolveAutoTheme(schedule, morning), "daylight");
  assert.equal(resolveAutoTheme(schedule, night), "midnight");
  // A window that wraps past midnight still works: dark from 06:00 to 22:00.
  const wrap = { ...schedule, themeLightAt: "22:00", themeDarkAt: "06:00" };
  assert.equal(resolveAutoTheme(wrap, new Date(2026, 0, 1, 23, 0, 0)), "daylight");
  assert.equal(resolveAutoTheme(wrap, new Date(2026, 0, 1, 3, 0, 0)), "daylight");
  assert.equal(resolveAutoTheme(wrap, new Date(2026, 0, 1, 12, 0, 0)), "midnight");
});

test("accent overrides stay legible", () => {
  for (const accent of ["#ffffff", "#ffff00", "#000000", "#22d3ee", "#ef4444"]) {
    const { vars } = resolveVars({ ...BASE, accentColor: accent, theme: "midnight" });
    assert.equal(vars["--accent"], accent);
    assert.ok(contrast(vars["--accent-text"], vars["--bg-canvas"]) >= 4.49, `${accent} accent text too faint`);
  }
  assert.ok(ensureContrast("#ffff00", "#ffffff", 4.5, "#000000") !== "#ffff00");
});

test("custom themes derive a full palette from a base", () => {
  const custom = compileCustomTheme({
    id: "demo",
    name: "Demo",
    base: "dracula",
    accent: "#ffcc00",
    tintStrength: 0.6,
    radius: 12,
    blur: 20,
    density: "compact",
  });
  assert.equal(custom.id, "custom:demo");
  assert.equal(custom.accent, "#ffcc00");
  assert.equal(custom.surface.length, 3);
  const { vars } = resolveVars({
    ...BASE,
    theme: "custom:demo",
    accentColor: "#ffcc00",
    customThemes: [
      {
        id: "demo",
        name: "Demo",
        base: "dracula",
        accent: "#ffcc00",
        tintStrength: 0.6,
        radius: 12,
        blur: 20,
        density: "compact",
      },
    ],
  });
  assert.equal(vars["--accent"], "#ffcc00");
});

test("font options are well formed", () => {
  for (const f of FONT_PAIRS) assert.ok(f.sans.length > 0 && f.display.length > 0);
  for (const m of MONO_FONTS) assert.ok(m.stack.includes("mono"));
});
