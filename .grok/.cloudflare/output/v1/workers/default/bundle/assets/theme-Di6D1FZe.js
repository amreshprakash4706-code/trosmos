// src/lib/theme/color.ts
var HEX_RE = /^#?([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
/** Parse `#rgb`, `#rrggbb` or `#rrggbbaa` into channels. Null when unparseable. */
function parseHex(input) {
	const m = HEX_RE.exec(String(input ?? "").trim());
	if (!m) return null;
	let hex = m[1];
	if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
	return {
		r: Number.parseInt(hex.slice(0, 2), 16),
		g: Number.parseInt(hex.slice(2, 4), 16),
		b: Number.parseInt(hex.slice(4, 6), 16)
	};
}
function toHex({ r, g, b }) {
	const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
	return "#" + [
		clamp(r),
		clamp(g),
		clamp(b)
	].map((n) => n.toString(16).padStart(2, "0")).join("");
}
function rgba({ r, g, b }, alpha) {
	return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${Number(Math.max(0, Math.min(1, alpha)).toFixed(3))})`;
}
/** Mix two colors in sRGB space. `t` = 0 returns `a`, 1 returns `b`. */
function mix(a, b, t) {
	const ca = parseHex(a);
	const cb = parseHex(b);
	if (!ca || !cb) return a;
	const k = Math.max(0, Math.min(1, t));
	return toHex({
		r: ca.r + (cb.r - ca.r) * k,
		g: ca.g + (cb.g - ca.g) * k,
		b: ca.b + (cb.b - ca.b) * k
	});
}
/** Lighten toward white (`amount` 0..1). */
function lighten(hex, amount) {
	return mix(hex, "#ffffff", amount);
}
/** Darken toward black (`amount` 0..1). */
function darken(hex, amount) {
	return mix(hex, "#000000", amount);
}
/** `rgba()` string for a hex color at a given alpha — used for tinted surfaces. */
function alpha(hex, a) {
	const c = parseHex(hex);
	return c ? rgba(c, a) : hex;
}
/** WCAG 2.x relative luminance of an sRGB color. */
function luminance(hex) {
	const c = parseHex(hex);
	if (!c) return 0;
	const channel = (v) => {
		const s = v / 255;
		return s <= .03928 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4;
	};
	return .2126 * channel(c.r) + .7152 * channel(c.g) + .0722 * channel(c.b);
}
/** WCAG contrast ratio between two opaque colors (1..21). */
function contrast(a, b) {
	const la = luminance(a);
	const lb = luminance(b);
	const hi = Math.max(la, lb);
	const lo = Math.min(la, lb);
	return (hi + .05) / (lo + .05);
}
/**
* Pick the foreground that reads best on `background` (white-ish or near-black),
* returning a value that always clears AA for body text when possible.
*/
function readableOn(background, light = "#ffffff", dark = "#0b0d12") {
	return contrast(background, light) >= contrast(background, dark) ? light : dark;
}
// src/lib/theme/themes.ts
var ANSI = {
	dark: [
		"#1a1d24",
		"#f07178",
		"#7ee787",
		"#e3b341",
		"#79b8ff",
		"#d2a8ff",
		"#56d4dd",
		"#c9d1d9",
		"#5c6370",
		"#ff8b92",
		"#9ae6a8",
		"#f2cc60",
		"#a5d6ff",
		"#e2c5ff",
		"#89e8ef",
		"#ffffff"
	],
	light: [
		"#24292f",
		"#cf222e",
		"#116329",
		"#7d4e00",
		"#0550ae",
		"#8250df",
		"#1b7c83",
		"#6e7781",
		"#57606a",
		"#a40e26",
		"#1a7f37",
		"#633c01",
		"#0969da",
		"#6639ba",
		"#1b7c83",
		"#24292f"
	]
};
var SYNTAX = {
	dark: {
		kw: "#7dd3fc",
		str: "#86efac",
		num: "#fbbf24",
		cmt: "#8b949e",
		ident: "#c4b5fd",
		fn: "#93c5fd",
		type: "#5eead4",
		attr: "#fda4af",
		op: "#cbd5e1",
		punct: "#94a3b8"
	},
	light: {
		kw: "#0550ae",
		str: "#116329",
		num: "#7d4e00",
		cmt: "#6e7781",
		ident: "#8250df",
		fn: "#0a3069",
		type: "#0f766e",
		attr: "#a40e26",
		op: "#24292f",
		punct: "#57606a"
	}
};
var THEMES = [
	{
		id: "midnight",
		name: "Midnight",
		colorScheme: "dark",
		bg: "#08090d",
		canvas: "#0e1016",
		surface: [
			"rgba(255,255,255,0.055)",
			"rgba(255,255,255,0.10)",
			"rgba(255,255,255,0.16)"
		],
		fg: "#f2f5fb",
		fgMuted: "#a3adc2",
		fgFaint: "#7c879c",
		border: "rgba(255,255,255,0.10)",
		borderStrong: "rgba(255,255,255,0.20)",
		glass: "rgba(13,15,22,0.82)",
		accent: "#3b82f6",
		danger: "#f87171",
		success: "#34d399",
		warning: "#fbbf24",
		info: "#38bdf8",
		tint: [
			"#3b82f6",
			"#06b6d4",
			"#7c3aed"
		],
		syntax: SYNTAX.dark,
		ansi: ANSI.dark,
		chart: [
			"#60a5fa",
			"#34d399",
			"#fbbf24",
			"#f472b6",
			"#a78bfa",
			"#22d3ee"
		],
		note: "The original deep-space look. Balanced contrast for long sessions."
	},
	{
		id: "daylight",
		name: "Daylight",
		colorScheme: "light",
		bg: "#eef1f7",
		canvas: "#fbfcfe",
		surface: [
			"rgba(16,24,40,0.045)",
			"rgba(16,24,40,0.085)",
			"rgba(16,24,40,0.14)"
		],
		fg: "#101828",
		fgMuted: "#4a5568",
		fgFaint: "#697586",
		border: "rgba(16,24,40,0.12)",
		borderStrong: "rgba(16,24,40,0.24)",
		glass: "rgba(255,255,255,0.80)",
		accent: "#2563eb",
		danger: "#c81e3a",
		success: "#0f7a52",
		warning: "#9a6400",
		info: "#0b6b96",
		tint: [
			"#93c5fd",
			"#a7f3d0",
			"#c7d2fe"
		],
		syntax: SYNTAX.light,
		ansi: ANSI.light,
		chart: [
			"#2563eb",
			"#0f7a52",
			"#9a6400",
			"#c81e3a",
			"#6d28d9",
			"#0b6b96"
		],
		note: "Bright, paper-like and cool. Built for daylight and projectors."
	},
	{
		id: "amoled",
		name: "AMOLED Black",
		colorScheme: "dark",
		bg: "#000000",
		canvas: "#000000",
		surface: [
			"rgba(255,255,255,0.06)",
			"rgba(255,255,255,0.11)",
			"rgba(255,255,255,0.17)"
		],
		fg: "#ffffff",
		fgMuted: "#b6bec9",
		fgFaint: "#8b95a1",
		border: "rgba(255,255,255,0.14)",
		borderStrong: "rgba(255,255,255,0.26)",
		glass: "rgba(0,0,0,0.90)",
		accent: "#22d3ee",
		danger: "#ff6b6b",
		success: "#4ade80",
		warning: "#fde047",
		info: "#67e8f9",
		tint: [
			"#22d3ee",
			"#818cf8",
			"#f472b6"
		],
		syntax: SYNTAX.dark,
		ansi: ANSI.dark,
		chart: [
			"#22d3ee",
			"#4ade80",
			"#fde047",
			"#ff6b6b",
			"#a78bfa",
			"#38bdf8"
		],
		note: "True black for OLED panels and battery saving."
	},
	{
		id: "contrast-dark",
		name: "High Contrast (dark)",
		colorScheme: "dark",
		bg: "#000000",
		canvas: "#08090b",
		surface: [
			"rgba(255,255,255,0.14)",
			"rgba(255,255,255,0.22)",
			"rgba(255,255,255,0.34)"
		],
		fg: "#ffffff",
		fgMuted: "#e6e9ef",
		fgFaint: "#c7ccd6",
		border: "rgba(255,255,255,0.55)",
		borderStrong: "rgba(255,255,255,0.85)",
		glass: "rgba(0,0,0,0.95)",
		accent: "#ffd60a",
		danger: "#ff5c5c",
		success: "#3ddc84",
		warning: "#ffd60a",
		info: "#5cd6ff",
		tint: [
			"#ffd60a",
			"#5cd6ff",
			"#ff5c5c"
		],
		syntax: {
			kw: "#5cd6ff",
			str: "#3ddc84",
			num: "#ffd60a",
			cmt: "#c7ccd6",
			ident: "#ff9de2",
			fn: "#7ce7ff",
			type: "#7ef7d1",
			attr: "#ffb3b3",
			op: "#ffffff",
			punct: "#e6e9ef"
		},
		ansi: [
			"#000000",
			"#ff5c5c",
			"#3ddc84",
			"#ffd60a",
			"#5cd6ff",
			"#ff9de2",
			"#7ce7ff",
			"#ffffff",
			"#8b95a1",
			"#ff8a8a",
			"#7ef7a8",
			"#ffe75c",
			"#9fe6ff",
			"#ffc2ec",
			"#b3f4ff",
			"#ffffff"
		],
		chart: [
			"#5cd6ff",
			"#3ddc84",
			"#ffd60a",
			"#ff5c5c",
			"#ff9de2",
			"#ffffff"
		],
		note: "WCAG AAA targets, thick borders, no glow. For low vision."
	},
	{
		id: "contrast-light",
		name: "High Contrast (light)",
		colorScheme: "light",
		bg: "#ffffff",
		canvas: "#ffffff",
		surface: [
			"rgba(0,0,0,0.07)",
			"rgba(0,0,0,0.13)",
			"rgba(0,0,0,0.20)"
		],
		fg: "#000000",
		fgMuted: "#1f2937",
		fgFaint: "#374151",
		border: "rgba(0,0,0,0.50)",
		borderStrong: "#000000",
		glass: "rgba(255,255,255,0.96)",
		accent: "#0b3fe8",
		danger: "#a4000f",
		success: "#005c2b",
		warning: "#6b4500",
		info: "#00527a",
		tint: [
			"#0b3fe8",
			"#005c2b",
			"#c2006a"
		],
		syntax: SYNTAX.light,
		ansi: [
			"#000000",
			"#a4000f",
			"#005c2b",
			"#5a3d00",
			"#0b3fe8",
			"#6a1bb0",
			"#00527a",
			"#1f2937",
			"#374151",
			"#d00013",
			"#007a39",
			"#7a5200",
			"#0b3fe8",
			"#8226d6",
			"#006c9e",
			"#000000"
		],
		chart: [
			"#0b3fe8",
			"#005c2b",
			"#6b4500",
			"#a4000f",
			"#6a1bb0",
			"#00527a"
		],
		note: "The same AAA targets on white for bright rooms."
	},
	{
		id: "sepia",
		name: "Paper",
		colorScheme: "light",
		bg: "#efe6d6",
		canvas: "#fbf6ea",
		surface: [
			"rgba(72,52,28,0.055)",
			"rgba(72,52,28,0.10)",
			"rgba(72,52,28,0.16)"
		],
		fg: "#2f2418",
		fgMuted: "#5b4a36",
		fgFaint: "#77644d",
		border: "rgba(72,52,28,0.18)",
		borderStrong: "rgba(72,52,28,0.32)",
		glass: "rgba(251,246,234,0.88)",
		accent: "#9a5b13",
		danger: "#a02c20",
		success: "#3f6b34",
		warning: "#8a5a06",
		info: "#33607a",
		tint: [
			"#c98a4b",
			"#a8b59a",
			"#d9c3a0"
		],
		syntax: {
			kw: "#8a4b0f",
			str: "#3f6b34",
			num: "#8a5a06",
			cmt: "#8a7a63",
			ident: "#7a3d5e",
			fn: "#2f5f7a",
			type: "#33607a",
			attr: "#a02c20",
			op: "#4a3a28",
			punct: "#77644d"
		},
		ansi: [
			"#2f2418",
			"#a02c20",
			"#3f6b34",
			"#8a5a06",
			"#2f5f7a",
			"#7a3d5e",
			"#33607a",
			"#6b5b47",
			"#8a7a63",
			"#c0392b",
			"#4f7d43",
			"#a67010",
			"#3d7394",
			"#96507a",
			"#3f7c96",
			"#2f2418"
		],
		chart: [
			"#9a5b13",
			"#3f6b34",
			"#8a5a06",
			"#a02c20",
			"#7a3d5e",
			"#33607a"
		],
		note: "Warm, low-blue paper. Easier on the eyes at night."
	},
	{
		id: "solarized-dark",
		name: "Solarized Dark",
		colorScheme: "dark",
		bg: "#002b36",
		canvas: "#073642",
		surface: [
			"rgba(147,161,161,0.08)",
			"rgba(147,161,161,0.15)",
			"rgba(147,161,161,0.24)"
		],
		fg: "#eee8d5",
		fgMuted: "#93a1a1",
		fgFaint: "#7c8f8f",
		border: "rgba(147,161,161,0.20)",
		borderStrong: "rgba(147,161,161,0.38)",
		glass: "rgba(0,43,54,0.86)",
		accent: "#2aa198",
		danger: "#dc322f",
		success: "#859900",
		warning: "#b58900",
		info: "#268bd2",
		tint: [
			"#2aa198",
			"#268bd2",
			"#6c71c4"
		],
		syntax: {
			kw: "#859900",
			str: "#2aa198",
			num: "#d33682",
			cmt: "#586e75",
			ident: "#b58900",
			fn: "#268bd2",
			type: "#6c71c4",
			attr: "#cb4b16",
			op: "#93a1a1",
			punct: "#657b83"
		},
		ansi: [
			"#073642",
			"#dc322f",
			"#859900",
			"#b58900",
			"#268bd2",
			"#d33682",
			"#2aa198",
			"#eee8d5",
			"#586e75",
			"#cb4b16",
			"#93a1a1",
			"#657b83",
			"#839496",
			"#6c71c4",
			"#268bd2",
			"#fdf6e3"
		],
		chart: [
			"#268bd2",
			"#2aa198",
			"#859900",
			"#b58900",
			"#d33682",
			"#6c71c4"
		],
		note: "Ethan Schoonover's classic. Cool teal, precise syntax."
	},
	{
		id: "solarized-light",
		name: "Solarized Light",
		colorScheme: "light",
		bg: "#fdf6e3",
		canvas: "#fffbf0",
		surface: [
			"rgba(88,110,117,0.06)",
			"rgba(88,110,117,0.12)",
			"rgba(88,110,117,0.19)"
		],
		fg: "#073642",
		fgMuted: "#586e75",
		fgFaint: "#657b83",
		border: "rgba(88,110,117,0.22)",
		borderStrong: "rgba(88,110,117,0.40)",
		glass: "rgba(253,246,227,0.90)",
		accent: "#1d7f78",
		danger: "#c4281f",
		success: "#5c6a00",
		warning: "#8a6700",
		info: "#1a6ea6",
		tint: [
			"#8ecfc9",
			"#a8c7ec",
			"#c3b8e8"
		],
		syntax: {
			kw: "#5c6a00",
			str: "#1d7f78",
			num: "#a82463",
			cmt: "#93a1a1",
			ident: "#8a6700",
			fn: "#1a6ea6",
			type: "#5b5fae",
			attr: "#a33d0c",
			op: "#586e75",
			punct: "#657b83"
		},
		ansi: [
			"#073642",
			"#c4281f",
			"#5c6a00",
			"#8a6700",
			"#1a6ea6",
			"#a82463",
			"#1d7f78",
			"#586e75",
			"#93a1a1",
			"#a33d0c",
			"#657b83",
			"#839496",
			"#586e75",
			"#5b5fae",
			"#1a6ea6",
			"#073642"
		],
		chart: [
			"#1a6ea6",
			"#1d7f78",
			"#5c6a00",
			"#8a6700",
			"#a82463",
			"#5b5fae"
		],
		note: "The light half of Solarized, on warm cream."
	},
	{
		id: "nord",
		name: "Nord",
		colorScheme: "dark",
		bg: "#2e3440",
		canvas: "#343b48",
		surface: [
			"rgba(216,222,233,0.07)",
			"rgba(216,222,233,0.13)",
			"rgba(216,222,233,0.21)"
		],
		fg: "#eceff4",
		fgMuted: "#b6c0d0",
		fgFaint: "#93a0b4",
		border: "rgba(216,222,233,0.16)",
		borderStrong: "rgba(216,222,233,0.30)",
		glass: "rgba(46,52,64,0.86)",
		accent: "#88c0d0",
		danger: "#bf616a",
		success: "#a3be8c",
		warning: "#ebcb8b",
		info: "#81a1c1",
		tint: [
			"#88c0d0",
			"#81a1c1",
			"#b48ead"
		],
		syntax: {
			kw: "#81a1c1",
			str: "#a3be8c",
			num: "#b48ead",
			cmt: "#7b869c",
			ident: "#d8dee9",
			fn: "#88c0d0",
			type: "#8fbcbb",
			attr: "#d08770",
			op: "#eceff4",
			punct: "#93a0b4"
		},
		ansi: [
			"#3b4252",
			"#bf616a",
			"#a3be8c",
			"#ebcb8b",
			"#81a1c1",
			"#b48ead",
			"#88c0d0",
			"#e5e9f0",
			"#4c566a",
			"#d08770",
			"#b1d196",
			"#f0d399",
			"#8fbcbb",
			"#c895bf",
			"#93ccdc",
			"#eceff4"
		],
		chart: [
			"#88c0d0",
			"#a3be8c",
			"#ebcb8b",
			"#bf616a",
			"#b48ead",
			"#81a1c1"
		],
		note: "Arctic blues and muted frost. Calm for long reading."
	},
	{
		id: "dracula",
		name: "Dracula",
		colorScheme: "dark",
		bg: "#191a22",
		canvas: "#21222c",
		surface: [
			"rgba(248,248,242,0.06)",
			"rgba(248,248,242,0.12)",
			"rgba(248,248,242,0.19)"
		],
		fg: "#f8f8f2",
		fgMuted: "#b9b9d0",
		fgFaint: "#9a9ab8",
		border: "rgba(248,248,242,0.14)",
		borderStrong: "rgba(248,248,242,0.28)",
		glass: "rgba(25,26,34,0.88)",
		accent: "#bd93f9",
		danger: "#ff5555",
		success: "#50fa7b",
		warning: "#f1fa8c",
		info: "#8be9fd",
		tint: [
			"#bd93f9",
			"#ff79c6",
			"#8be9fd"
		],
		syntax: {
			kw: "#ff79c6",
			str: "#f1fa8c",
			num: "#bd93f9",
			cmt: "#6272a4",
			ident: "#f8f8f2",
			fn: "#50fa7b",
			type: "#8be9fd",
			attr: "#ffb86c",
			op: "#ff79c6",
			punct: "#b9b9d0"
		},
		ansi: [
			"#21222c",
			"#ff5555",
			"#50fa7b",
			"#f1fa8c",
			"#bd93f9",
			"#ff79c6",
			"#8be9fd",
			"#f8f8f2",
			"#6272a4",
			"#ff6e6e",
			"#69ff94",
			"#ffffa5",
			"#d6acff",
			"#ff92df",
			"#a4ffff",
			"#ffffff"
		],
		chart: [
			"#bd93f9",
			"#50fa7b",
			"#f1fa8c",
			"#ff79c6",
			"#8be9fd",
			"#ffb86c"
		],
		note: "The purple favourite. High energy, distinctive."
	},
	{
		id: "gruvbox",
		name: "Gruvbox",
		colorScheme: "dark",
		bg: "#1d2021",
		canvas: "#282828",
		surface: [
			"rgba(235,219,178,0.07)",
			"rgba(235,219,178,0.13)",
			"rgba(235,219,178,0.21)"
		],
		fg: "#ebdbb2",
		fgMuted: "#bdae93",
		fgFaint: "#a89984",
		border: "rgba(235,219,178,0.16)",
		borderStrong: "rgba(235,219,178,0.32)",
		glass: "rgba(29,32,33,0.88)",
		accent: "#fabd2f",
		danger: "#fb4934",
		success: "#b8bb26",
		warning: "#fe8019",
		info: "#83a598",
		tint: [
			"#fabd2f",
			"#83a598",
			"#d3869b"
		],
		syntax: {
			kw: "#fb4934",
			str: "#b8bb26",
			num: "#d3869b",
			cmt: "#928374",
			ident: "#83a598",
			fn: "#fabd2f",
			type: "#8ec07c",
			attr: "#fe8019",
			op: "#ebdbb2",
			punct: "#a89984"
		},
		ansi: [
			"#282828",
			"#cc241d",
			"#98971a",
			"#d79921",
			"#458588",
			"#b16286",
			"#689d6a",
			"#a89984",
			"#928374",
			"#fb4934",
			"#b8bb26",
			"#fabd2f",
			"#83a598",
			"#d3869b",
			"#8ec07c",
			"#ebdbb2"
		],
		chart: [
			"#fabd2f",
			"#83a598",
			"#d3869b",
			"#fb4934",
			"#b8bb26",
			"#fe8019"
		],
		note: "Warm retro terminal. Gold-on-charcoal."
	},
	{
		id: "rose-pine",
		name: "Rose Pine",
		colorScheme: "dark",
		bg: "#191724",
		canvas: "#1f1d2e",
		surface: [
			"rgba(224,222,244,0.06)",
			"rgba(224,222,244,0.12)",
			"rgba(224,222,244,0.19)"
		],
		fg: "#e0def4",
		fgMuted: "#b3b0cc",
		fgFaint: "#908caa",
		border: "rgba(224,222,244,0.14)",
		borderStrong: "rgba(224,222,244,0.28)",
		glass: "rgba(25,23,36,0.88)",
		accent: "#c4a7e7",
		danger: "#eb6f92",
		success: "#9ccfd8",
		warning: "#f6c177",
		info: "#31748f",
		tint: [
			"#c4a7e7",
			"#eb6f92",
			"#9ccfd8"
		],
		syntax: {
			kw: "#c4a7e7",
			str: "#9ccfd8",
			num: "#f6c177",
			cmt: "#6e6a86",
			ident: "#e0def4",
			fn: "#ebbcba",
			type: "#31748f",
			attr: "#eb6f92",
			op: "#e0def4",
			punct: "#908caa"
		},
		ansi: [
			"#26233a",
			"#eb6f92",
			"#9ccfd8",
			"#f6c177",
			"#31748f",
			"#c4a7e7",
			"#ebbcba",
			"#e0def4",
			"#6e6a86",
			"#eb6f92",
			"#9ccfd8",
			"#f6c177",
			"#31748f",
			"#c4a7e7",
			"#ebbcba",
			"#e0def4"
		],
		chart: [
			"#c4a7e7",
			"#eb6f92",
			"#9ccfd8",
			"#f6c177",
			"#31748f",
			"#ebbcba"
		],
		note: "Soft rose and iris. Gentle but distinctive."
	},
	{
		id: "catppuccin-mocha",
		name: "Catppuccin Mocha",
		colorScheme: "dark",
		bg: "#11111b",
		canvas: "#181825",
		surface: [
			"rgba(205,214,244,0.055)",
			"rgba(205,214,244,0.11)",
			"rgba(205,214,244,0.18)"
		],
		fg: "#cdd6f4",
		fgMuted: "#a6adc8",
		fgFaint: "#7f849c",
		border: "rgba(205,214,244,0.13)",
		borderStrong: "rgba(205,214,244,0.26)",
		glass: "rgba(17,17,27,0.88)",
		accent: "#cba6f7",
		danger: "#f38ba8",
		success: "#a6e3a1",
		warning: "#f9e2af",
		info: "#89b4fa",
		tint: [
			"#cba6f7",
			"#89b4fa",
			"#f5c2e7"
		],
		syntax: {
			kw: "#cba6f7",
			str: "#a6e3a1",
			num: "#fab387",
			cmt: "#6c7086",
			ident: "#f5c2e7",
			fn: "#89b4fa",
			type: "#94e2d5",
			attr: "#f38ba8",
			op: "#cdd6f4",
			punct: "#a6adc8"
		},
		ansi: [
			"#45475a",
			"#f38ba8",
			"#a6e3a1",
			"#f9e2af",
			"#89b4fa",
			"#f5c2e7",
			"#94e2d5",
			"#bac2de",
			"#585b70",
			"#f38ba8",
			"#a6e3a1",
			"#f9e2af",
			"#89b4fa",
			"#f5c2e7",
			"#94e2d5",
			"#a6adc8"
		],
		chart: [
			"#cba6f7",
			"#89b4fa",
			"#a6e3a1",
			"#f9e2af",
			"#f38ba8",
			"#94e2d5"
		],
		note: "The flagship Catppuccin flavour. Pastel on deep indigo."
	},
	{
		id: "catppuccin-macchiato",
		name: "Catppuccin Macchiato",
		colorScheme: "dark",
		bg: "#181926",
		canvas: "#1e2030",
		surface: [
			"rgba(202,211,245,0.055)",
			"rgba(202,211,245,0.11)",
			"rgba(202,211,245,0.18)"
		],
		fg: "#cad3f5",
		fgMuted: "#a5adcb",
		fgFaint: "#8087a2",
		border: "rgba(202,211,245,0.13)",
		borderStrong: "rgba(202,211,245,0.26)",
		glass: "rgba(24,25,38,0.88)",
		accent: "#c6a0f6",
		danger: "#ed8796",
		success: "#a6da95",
		warning: "#eed49f",
		info: "#8aadf4",
		tint: [
			"#c6a0f6",
			"#8aadf4",
			"#f5bde6"
		],
		syntax: {
			kw: "#c6a0f6",
			str: "#a6da95",
			num: "#f5a97f",
			cmt: "#6e738d",
			ident: "#f5bde6",
			fn: "#8aadf4",
			type: "#8bd5ca",
			attr: "#ed8796",
			op: "#cad3f5",
			punct: "#a5adcb"
		},
		ansi: [
			"#494d64",
			"#ed8796",
			"#a6da95",
			"#eed49f",
			"#8aadf4",
			"#f5bde6",
			"#8bd5ca",
			"#b8c0e0",
			"#5b6078",
			"#ed8796",
			"#a6da95",
			"#eed49f",
			"#8aadf4",
			"#f5bde6",
			"#8bd5ca",
			"#a5adcb"
		],
		chart: [
			"#c6a0f6",
			"#8aadf4",
			"#a6da95",
			"#eed49f",
			"#ed8796",
			"#8bd5ca"
		],
		note: "A touch lighter than Mocha, same pastel family."
	},
	{
		id: "catppuccin-frappe",
		name: "Catppuccin Frappé",
		colorScheme: "dark",
		bg: "#232634",
		canvas: "#292c3c",
		surface: [
			"rgba(198,208,245,0.06)",
			"rgba(198,208,245,0.12)",
			"rgba(198,208,245,0.19)"
		],
		fg: "#c6d0f5",
		fgMuted: "#a5adce",
		fgFaint: "#838ba7",
		border: "rgba(198,208,245,0.14)",
		borderStrong: "rgba(198,208,245,0.28)",
		glass: "rgba(35,38,52,0.88)",
		accent: "#ca9ee6",
		danger: "#e78284",
		success: "#a6d189",
		warning: "#e5c890",
		info: "#8caaee",
		tint: [
			"#ca9ee6",
			"#8caaee",
			"#f4b8e4"
		],
		syntax: {
			kw: "#ca9ee6",
			str: "#a6d189",
			num: "#ef9f76",
			cmt: "#737994",
			ident: "#f4b8e4",
			fn: "#8caaee",
			type: "#81c8be",
			attr: "#e78284",
			op: "#c6d0f5",
			punct: "#a5adce"
		},
		ansi: [
			"#51576d",
			"#e78284",
			"#a6d189",
			"#e5c890",
			"#8caaee",
			"#f4b8e4",
			"#81c8be",
			"#b5bfe2",
			"#626880",
			"#e78284",
			"#a6d189",
			"#e5c890",
			"#8caaee",
			"#f4b8e4",
			"#81c8be",
			"#a5adce"
		],
		chart: [
			"#ca9ee6",
			"#8caaee",
			"#a6d189",
			"#e5c890",
			"#e78284",
			"#81c8be"
		],
		note: "The mid-dark Catppuccin flavour."
	},
	{
		id: "catppuccin-latte",
		name: "Catppuccin Latte",
		colorScheme: "light",
		bg: "#eff1f5",
		canvas: "#ffffff",
		surface: [
			"rgba(76,79,105,0.055)",
			"rgba(76,79,105,0.11)",
			"rgba(76,79,105,0.18)"
		],
		fg: "#4c4f69",
		fgMuted: "#5c5f77",
		fgFaint: "#6c6f85",
		border: "rgba(76,79,105,0.16)",
		borderStrong: "rgba(76,79,105,0.30)",
		glass: "rgba(239,241,245,0.90)",
		accent: "#8839ef",
		danger: "#d20f39",
		success: "#40a02b",
		warning: "#df8e1d",
		info: "#1e66f5",
		tint: [
			"#b490f5",
			"#8fb3f7",
			"#f2a7d0"
		],
		syntax: {
			kw: "#8839ef",
			str: "#40a02b",
			num: "#fe640b",
			cmt: "#9ca0b0",
			ident: "#ea76cb",
			fn: "#1e66f5",
			type: "#179299",
			attr: "#d20f39",
			op: "#4c4f69",
			punct: "#6c6f85"
		},
		ansi: [
			"#5c5f77",
			"#d20f39",
			"#40a02b",
			"#df8e1d",
			"#1e66f5",
			"#ea76cb",
			"#179299",
			"#acb0be",
			"#6c6f85",
			"#d20f39",
			"#40a02b",
			"#df8e1d",
			"#1e66f5",
			"#ea76cb",
			"#179299",
			"#4c4f69"
		],
		chart: [
			"#8839ef",
			"#1e66f5",
			"#40a02b",
			"#df8e1d",
			"#d20f39",
			"#179299"
		],
		note: "Catppuccin's daylight sibling."
	}
];
var THEME_BY_ID = Object.fromEntries(THEMES.map((t) => [t.id, t]));
/** Legacy v5.1 settings used `dark` / `light`; keep upgrades lossless. */
var LEGACY_THEME_IDS = {
	dark: "midnight",
	light: "daylight"
};
function themeById(id) {
	if (!id) return void 0;
	return THEME_BY_ID[id] ?? THEME_BY_ID[LEGACY_THEME_IDS[id] ?? ""];
}
// src/lib/theme/index.ts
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
var FONT_PAIRS = [
	{
		id: "system",
		name: "System",
		sans: "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
		display: "ui-sans-serif, system-ui, -apple-system, \"Segoe UI Variable Display\", \"Segoe UI\", Roboto, sans-serif"
	},
	{
		id: "grotesk",
		name: "Grotesk",
		sans: "\"Space Grotesk\", \"Segoe UI Variable Display\", \"Segoe UI\", ui-sans-serif, system-ui, sans-serif",
		display: "\"Space Grotesk\", \"Segoe UI Variable Display\", \"Segoe UI\", ui-sans-serif, system-ui, sans-serif"
	},
	{
		id: "humanist",
		name: "Humanist",
		sans: "\"Segoe UI\", \"Noto Sans\", \"Helvetica Neue\", Arial, ui-sans-serif, system-ui, sans-serif",
		display: "\"Segoe UI Semibold\", \"Segoe UI\", \"Noto Sans\", ui-sans-serif, sans-serif"
	},
	{
		id: "geometric",
		name: "Geometric",
		sans: "\"Century Gothic\", \"Futura\", \"Avenir Next\", \"Segoe UI\", ui-sans-serif, system-ui, sans-serif",
		display: "\"Century Gothic\", \"Avenir Next\", \"Segoe UI\", ui-sans-serif, system-ui, sans-serif"
	},
	{
		id: "rounded",
		name: "Rounded",
		sans: "\"SF Pro Rounded\", \"Segoe UI Variable Display\", \"Nunito\", \"Varela Round\", ui-rounded, system-ui, sans-serif",
		display: "\"SF Pro Rounded\", \"Segoe UI Variable Display\", ui-rounded, system-ui, sans-serif"
	},
	{
		id: "mono-ui",
		name: "Monospace",
		sans: "ui-monospace, \"Cascadia Code\", \"JetBrains Mono\", \"SFMono-Regular\", Consolas, monospace",
		display: "ui-monospace, \"Cascadia Mono\", \"JetBrains Mono\", Consolas, monospace"
	}
];
var MONO_FONTS = [
	{
		id: "cascadia",
		name: "Cascadia Code",
		stack: "\"Cascadia Code\", \"Cascadia Mono\", ui-monospace, Consolas, monospace"
	},
	{
		id: "jetbrains",
		name: "JetBrains Mono",
		stack: "\"JetBrains Mono\", ui-monospace, \"Cascadia Code\", Consolas, monospace"
	},
	{
		id: "fira",
		name: "Fira Code",
		stack: "\"Fira Code\", ui-monospace, \"Cascadia Code\", Consolas, monospace"
	},
	{
		id: "consolas",
		name: "Consolas",
		stack: "Consolas, \"Courier New\", ui-monospace, monospace"
	},
	{
		id: "system",
		name: "System mono",
		stack: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
	}
];
var DENSITY = {
	compact: {
		text: "0.92",
		gap: "0.25rem",
		row: "1.9rem",
		pad: "0.5rem"
	},
	comfortable: {
		text: "1",
		gap: "0.5rem",
		row: "2.35rem",
		pad: "0.75rem"
	},
	spacious: {
		text: "1.06",
		gap: "0.75rem",
		row: "2.85rem",
		pad: "1rem"
	}
};
var MOTION = {
	full: {
		fast: "120ms",
		base: "220ms",
		slow: "380ms",
		ease: "cubic-bezier(0.22, 1, 0.36, 1)",
		spring: "cubic-bezier(0.34, 1.56, 0.64, 1)"
	},
	snappy: {
		fast: "80ms",
		base: "130ms",
		slow: "200ms",
		ease: "cubic-bezier(0.3, 1, 0.4, 1)",
		spring: "cubic-bezier(0.4, 1.4, 0.6, 1)"
	},
	none: {
		fast: "0.01ms",
		base: "0.01ms",
		slow: "0.01ms",
		ease: "linear",
		spring: "linear"
	}
};
function minutesOf(hhmm) {
	const [h, m] = String(hhmm || "07:00").split(":").map((n) => Number.parseInt(n, 10));
	return (Number.isFinite(h) ? h : 7) * 60 + (Number.isFinite(m) ? m : 0);
}
/** Which theme `auto` resolves to right now (schedule-aware). */
function resolveAutoTheme(settings, now = /* @__PURE__ */ new Date()) {
	if (settings.themeScheduleEnabled) {
		const mins = now.getHours() * 60 + now.getMinutes();
		const light = minutesOf(settings.themeLightAt);
		const dark = minutesOf(settings.themeDarkAt);
		return (light <= dark ? mins >= light && mins < dark : mins >= light || mins < dark) ? settings.autoThemeLight : settings.autoThemeDark;
	}
	return (typeof window !== "undefined" && typeof window.matchMedia === "function" ? window.matchMedia("(prefers-color-scheme: light)").matches : false) ? settings.autoThemeLight : settings.autoThemeDark;
}
/** Push a color toward `fg` until it clears `target` contrast against `bg`. */
function ensureContrast(color, bg, target, fg = "#ffffff") {
	if (!parseHex(color) || !parseHex(bg)) return color;
	let out = color;
	for (let i = 0; i < 24 && contrast(out, bg) < target; i += 1) out = mix(out, fg, .12);
	return out;
}
/** Compile a user-built theme by deriving a full palette from a shipped base. */
function compileCustomTheme(custom) {
	const base = THEME_BY_ID[custom.base] ?? THEMES[0];
	const dark = base.colorScheme === "dark";
	const accent = parseHex(custom.accent) ? custom.accent : base.accent;
	const tintMix = Math.max(0, Math.min(1, custom.tintStrength));
	const toward = dark ? "#ffffff" : "#101828";
	const tintSurface = (s, i) => tintMix === 0 ? s : mix(s.replace(/rgba?\([^)]*\)/, toward), alpha(accent, .35), .05 * tintMix * (i + 1));
	return {
		...base,
		id: `custom:${custom.id}`,
		name: custom.name || "Custom",
		accent,
		fg: dark ? base.fg : mix(base.fg, accent, .06 * tintMix),
		surface: [
			tintSurface(base.surface[0], 0),
			tintSurface(base.surface[1], 1),
			tintSurface(base.surface[2], 2)
		],
		note: `Custom theme based on ${base.name}.`
	};
}
/** Resolve settings → the concrete theme being painted. */
function resolveTheme(settings, now = /* @__PURE__ */ new Date()) {
	const requested = settings.theme === "auto" ? resolveAutoTheme(settings, now) : settings.theme;
	if (requested.startsWith("custom:")) {
		const id = requested.slice(7);
		const custom = settings.customThemes.find((c) => c.id === id);
		if (custom) return compileCustomTheme(custom);
	}
	return themeById(requested) ?? THEMES[0];
}
/**
* The full CSS custom-property set for a settings object. Every value is a
* string so it can go straight into `style.setProperty` or an inline `<style>`.
*/
function resolveVars(settings, now = /* @__PURE__ */ new Date()) {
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
	const textScale = Math.max(.8, Math.min(1.5, settings.textScale));
	const glassBg = settings.windowStyle === "solid" ? theme.canvas : theme.glass;
	const dangerText = ensureContrast(theme.danger, theme.canvas, 4.5, theme.fg);
	const successText = ensureContrast(theme.success, theme.canvas, 4.5, theme.fg);
	const warningText = ensureContrast(theme.warning, theme.canvas, 4.5, theme.fg);
	const infoText = ensureContrast(theme.info, theme.canvas, 4.5, theme.fg);
	const vars = {
		"--bg-app": theme.bg,
		"--bg-canvas": theme.canvas,
		"--canvas-veil": alpha(theme.canvas, settings.windowStyle === "solid" ? 1 : .9),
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
		"--accent-hover": dark ? lighten(accent, .16) : darken(accent, .12),
		"--accent-strong": dark ? lighten(accent, .28) : darken(accent, .22),
		"--accent-soft": alpha(accent, dark ? .18 : .14),
		"--accent-faint": alpha(accent, dark ? .1 : .08),
		"--danger": dangerText,
		"--danger-base": theme.danger,
		"--danger-soft": alpha(theme.danger, .16),
		"--success": successText,
		"--success-base": theme.success,
		"--success-soft": alpha(theme.success, .16),
		"--warning": warningText,
		"--warning-base": theme.warning,
		"--warning-soft": alpha(theme.warning, .16),
		"--info": infoText,
		"--info-base": theme.info,
		"--info-soft": alpha(theme.info, .16),
		"--glass-bg": glassBg,
		"--glass-bg-strong": settings.windowStyle === "solid" ? theme.canvas : alpha(mix(theme.canvas, theme.bg, .4), .9),
		"--glass-border": theme.borderStrong,
		"--blur": `${blur}px`,
		"--shadow-window": dark ? `0 ${Math.round(radius / 2 + 18)}px ${Math.round(radius * 2 + 34)}px -18px rgba(0,0,0,0.72), 0 6px 18px -8px rgba(0,0,0,0.5)` : `0 ${Math.round(radius / 2 + 14)}px ${Math.round(radius * 2 + 26)}px -20px rgba(15,23,42,0.32), 0 4px 14px -8px rgba(15,23,42,0.18)`,
		"--radius-os": `${radius}px`,
		"--radius-sm": `${Math.max(2, Math.round(radius * .4))}px`,
		"--radius-md": `${Math.max(4, Math.round(radius * .7))}px`,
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
		"--dim-inactive": settings.dimInactive ? "0.9" : "1"
	};
	theme.ansi.forEach((c, i) => {
		vars[`--ansi-${i}`] = c;
	});
	theme.chart.forEach((c, i) => {
		vars[`--chart-${i + 1}`] = c;
	});
	return {
		theme,
		vars,
		scheme: theme.colorScheme
	};
}
var THEME_STORAGE_KEY = "trosmos.appearance.v1";
/** Browser: paint a theme and mirror it for the pre-paint bootstrap. */
function applyTheme(settings, now = /* @__PURE__ */ new Date()) {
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
		window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify({
			id: resolved.theme.id,
			scheme: resolved.scheme,
			vars: resolved.vars,
			motion: settings.motion,
			animated: settings.animatedWallpaper,
			dim: settings.dimInactive
		}));
	} catch {}
	return resolved;
}
/** Contrast report used by Settings and the audit test. */
function themeContrastReport(settings) {
	const { theme } = resolveVars(settings);
	const accent = parseHex(settings.accentColor) ? settings.accentColor : theme.accent;
	return {
		theme,
		rows: [
			{
				label: "Body text on window",
				fg: theme.fg,
				bg: theme.canvas,
				required: 4.5
			},
			{
				label: "Muted text on window",
				fg: theme.fgMuted,
				bg: theme.canvas,
				required: 3
			},
			{
				label: "Body text on desktop",
				fg: theme.fg,
				bg: theme.bg,
				required: 4.5
			},
			{
				label: "Accent label",
				fg: readableOn(accent, "#ffffff", "#0b0d12"),
				bg: accent,
				required: 4.5
			},
			{
				label: "Accent text on window",
				fg: ensureContrast(accent, theme.canvas, 4.5, theme.fg),
				bg: theme.canvas,
				required: 4.5
			}
		].map((r) => ({
			...r,
			ratio: Number(contrast(r.fg, r.bg).toFixed(2))
		}))
	};
}
export { resolveAutoTheme as a, THEME_BY_ID as c, applyTheme as i, MONO_FONTS as n, themeContrastReport as o, THEME_STORAGE_KEY as r, THEMES as s, FONT_PAIRS as t };

//# sourceMappingURL=theme-Di6D1FZe.js.map