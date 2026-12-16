# Theming

Trosmos has one rule: **components never choose colours**. They consume semantic
CSS variables, and a theme supplies those variables. That is why switching themes
repaints the window chrome, menus, terminal, syntax highlighting and charts
together, with no per-app work and no re-render.

## The three layers

```
primitives        theme object (lib/theme/themes.ts)
    ↓
semantic tokens   resolveVars() → ~90 CSS custom properties (lib/theme/index.ts)
    ↓
component tokens  glass, radius, blur, shadows, motion (src/styles.css)
    ↓
components        Tailwind utilities bound to tokens (bg-surface-1, text-fg, …)
```

`resolveVars(settings)` is pure and isomorphic: the runtime applier, the Settings
preview and the contrast audit all call it, so what you preview is what you get.

## Shipped themes

| Theme | Scheme | Notes |
| --- | --- | --- |
| `midnight` | dark | Default. Cool near-black with a blue accent. |
| `daylight` | light | Neutral light with strong text contrast. |
| `amoled` | dark | True black for OLED panels. |
| `contrast-dark` | dark | WCAG AAA targets. |
| `contrast-light` | light | WCAG AAA targets on light. |
| `sepia` | light | Warm paper for long reading. |
| `solarized-dark` / `solarized-light` | dark / light | Ethan Schoonover's palette. |
| `nord` | dark | Arctic blues. |
| `dracula` | dark | Purple-forward. |
| `gruvbox` | dark | Warm retro. |
| `rose-pine` | dark | Muted rose. |
| `catppuccin-mocha` / `-macchiato` / `-frappe` / `-latte` | dark ×3, light | The Catppuccin family. |

`LEGACY_THEME_IDS` maps the 5.1 names (`dark`, `light`) onto their 6.0
equivalents, so an upgraded account keeps its look.

## Tokens

The full set is emitted by `resolveVars`; the ones components should use:

| Token | Use |
| --- | --- |
| `--bg-app`, `--bg-canvas` | Desktop and window canvas. |
| `--surface-1/2/3` | Raised surfaces (cards, inputs, menus). |
| `--fg`, `--fg-muted`, `--fg-faint` | Text hierarchy. |
| `--border`, `--border-strong` (utilities `border-line`, `border-line-strong`) | Separators and outlines. |
| `--accent`, `--accent-fg`, `--accent-text`, `--accent-soft`, `--accent-faint`, `--accent-hover`, `--accent-strong` | Selection, focus, primary buttons. |
| `--danger`, `--success`, `--warning`, `--info` (+ `-base`, `-soft`) | Status. |
| `--glass-bg`, `--glass-bg-strong`, `--glass-border`, `--blur`, `--shadow-window` | Glass panels. |
| `--radius-os`, `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl` | Corner radii scaled by the radius slider. |
| `--density-text`, `--density-gap`, `--density-row`, `--density-pad` | Density. |
| `--font-sans`, `--font-display`, `--font-mono` | Typography. |
| `--text-scale` | Root text scale. |
| `--syntax-kw`, `--syntax-str`, `--syntax-num`, `--syntax-cmt`, `--syntax-fn`, … | Editor highlighting. |
| `--ansi-0 … --ansi-15` | Terminal palette. |
| `--chart-1 … --chart-8` | Data visualisation. |
| `--dur-fast`, `--dur-base`, `--dur-slow`, `--ease`, `--ease-spring` | Animation timing. |
| `--tint-1/2/3` | Theme tint applied to surfaces. |
| `--canvas-veil` | Opaque-enough canvas for menus and dialogs. |
| `--scrim` | Overlay dimming (set per scheme in `styles.css`). |

Tailwind v4 is bridged once in `src/styles.css`:

```css
@theme inline {
  --color-surface-1: var(--surface-1);
  --color-fg: var(--fg);
  /* … */
}
```

so `bg-surface-1`, `text-fg`, `border-line` and friends are the sanctioned
utilities. **Do not use `bg-white/10`, `border-white/5`, `text-white` or raw hex
in a component** — those are exactly the values that vanish on light themes.

## Adding a theme

1. Append a `ThemeDef` to `THEMES` in `lib/theme/themes.ts` with `id`, `name`,
   `note`, `colorScheme`, and the palette fields (`bg`, `canvas`, `surface[]`,
   `fg`, `fgMuted`, `fgFaint`, `border`, `borderStrong`, `accent`, `danger`,
   `success`, `warning`, `info`, `glass`).
2. Run the tests: `npm test` asserts every shipped theme meets its contrast
   targets and that `resolveVars` emits every required token.
3. Open Settings → Appearance: the new theme appears in the gallery
   automatically (the gallery maps over `THEMES`).

## Contrast rules

- Body text on canvas: **≥ 4.5:1**.
- Muted text: **≥ 3:1**; faint text: **≥ 2:1** (decorative only).
- Text on the accent: chosen automatically by `readableOn`, never a fixed white.
- Status colours used as text are pushed toward legibility by `ensureContrast`.
- The `contrast-dark` and `contrast-light` themes target AAA (7:1) for body text.

`themeContrastReport(settings)` returns the rows shown in Settings → Appearance →
Contrast report, measured against the theme currently applied.

## Accent, density and type

- **Accent** overrides the theme's accent and re-derives hover, strong, soft,
  faint and text-safe variants.
- **Density** (compact / comfortable / spacious) scales paddings and control
  heights.
- **Radius** (0–28px) and **blur** (0–48px) are clamped and applied to every
  surface; `windowStyle: "solid"` forces blur to 0 for performance.
- **Text scale** (85–140%) applies at the root, so rem-based sizing scales.
- **Font pair** and **code font** swap the `--font-*` stacks.

## Automatic theme

`theme: "auto"` resolves in this order:

1. If a schedule is enabled, by time window (`themeLightAt` → `themeDarkAt`,
   wrapping midnight correctly).
2. Otherwise the operating system's `prefers-color-scheme`.

The shell re-resolves every minute and on visibility change, so a laptop that
wakes at dusk is already dark.

## Custom themes

A custom theme stores a base theme id, an accent, a tint strength and optional
radius/blur/density. `compileCustomTheme` derives the full palette from the base,
so a custom theme can never be missing a token. Custom themes are part of
`OsSettings`, which means they sync across devices and survive reloads; the
Appearance panel can export and import them as JSON.

## Motion

`motion` is `full`, `snappy` or `none`; `reduceMotion` and the OS
`prefers-reduced-motion` setting both collapse animations to near-zero. Animated
wallpapers respect the same switches.

## Wallpapers

Fourteen procedural wallpapers (`lib/theme/wallpapers.ts`), each a CSS class
(`.wallpaper-aurora`, …) that mixes the theme's accent and canvas so light and
dark themes both look intentional. They are pure CSS: no image downloads, no
network requests, no layout shift.

Workspaces may override the global wallpaper; the override is cleared from
Settings → Wallpaper.
