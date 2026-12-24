// src/lib/trosmos/core.ts
var OS_VERSION = "6.0.0";
var MAX_FILE_SIZE_BYTES = 15e5;
var MAX_STORAGE_BYTES = 52428800;
var MAX_FILES_PER_USER = 4e3;
var SYSTEM_PATHS = /* @__PURE__ */ new Set([
	"/",
	"/Home",
	"/Trash"
]);
function uid(prefix = "") {
	const id = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID().replace(/-/g, "") : Math.random().toString(16).slice(2) + Date.now().toString(16);
	return prefix ? `${prefix}_${id.slice(0, 24)}` : id;
}
function safeName(name) {
	return String(name ?? "").replace(/[<>:"/\\|?*\u0000-\u001f]/g, "").replace(/^\.+/, "").trim().slice(0, 255) || "untitled";
}
function normalizePath(input) {
	let p = String(input || "/").replace(/\\/g, "/");
	if (!p.startsWith("/")) p = "/" + p;
	const parts = [];
	for (const seg of p.split("/")) {
		if (!seg || seg === ".") continue;
		if (seg === "..") {
			parts.pop();
			continue;
		}
		parts.push(seg);
	}
	return "/" + parts.join("/");
}
function parentPath(path) {
	const n = normalizePath(path);
	if (n === "/") return null;
	const idx = n.lastIndexOf("/");
	return idx <= 0 ? "/" : n.slice(0, idx);
}
function joinPath(...parts) {
	return normalizePath("/" + parts.map((p) => String(p ?? "").replace(/^\/+|\/+$/g, "")).filter(Boolean).join("/"));
}
function basename(path) {
	const n = normalizePath(path);
	if (n === "/") return "";
	return n.slice(n.lastIndexOf("/") + 1);
}
function isSystemPath(path) {
	return SYSTEM_PATHS.has(normalizePath(path));
}
function isDescendantPath(parent, maybeChild) {
	const p = normalizePath(parent);
	const c = normalizePath(maybeChild);
	if (p === "/") return c !== "/";
	return c === p || c.startsWith(p + "/");
}
var MIME = {
	txt: "text/plain",
	md: "text/markdown",
	markdown: "text/markdown",
	json: "application/json",
	html: "text/html",
	htm: "text/html",
	css: "text/css",
	js: "text/javascript",
	mjs: "text/javascript",
	ts: "text/typescript",
	tsx: "text/typescript",
	jsx: "text/javascript",
	svg: "image/svg+xml",
	csv: "text/csv",
	xml: "application/xml",
	yml: "text/yaml",
	yaml: "text/yaml",
	toml: "text/plain",
	ini: "text/plain",
	log: "text/plain",
	sh: "text/x-shellscript",
	py: "text/x-python",
	rb: "text/x-ruby",
	go: "text/x-go",
	rs: "text/x-rust",
	c: "text/x-c",
	h: "text/x-c",
	cpp: "text/x-c",
	java: "text/x-java",
	png: "image/png",
	jpg: "image/jpeg",
	jpeg: "image/jpeg",
	gif: "image/gif",
	webp: "image/webp",
	ico: "image/x-icon",
	pdf: "application/pdf",
	zip: "application/zip",
	mp3: "audio/mpeg",
	wav: "audio/wav",
	ogg: "audio/ogg",
	mp4: "video/mp4",
	webm: "video/webm"
};
var TEXT_EXT = /* @__PURE__ */ new Set([
	"txt",
	"md",
	"markdown",
	"json",
	"html",
	"htm",
	"css",
	"js",
	"mjs",
	"ts",
	"tsx",
	"jsx",
	"svg",
	"csv",
	"xml",
	"yml",
	"yaml",
	"toml",
	"ini",
	"log",
	"sh",
	"py",
	"rb",
	"go",
	"rs",
	"c",
	"h",
	"cpp",
	"java"
]);
function extOf(name) {
	const i = name.lastIndexOf(".");
	return i > 0 ? name.slice(i + 1).toLowerCase() : "";
}
function mimeFromName(name) {
	return MIME[extOf(name)] || "application/octet-stream";
}
function isTextMime(mime, name) {
	if (name && TEXT_EXT.has(extOf(name))) return true;
	if (!mime) return false;
	return mime.startsWith("text/") || mime === "application/json" || mime === "application/javascript" || mime === "application/xml" || mime === "image/svg+xml";
}
function isImageMime(mime, name) {
	if (mime?.startsWith("image/")) return true;
	if (name) {
		const e = extOf(name);
		return [
			"png",
			"jpg",
			"jpeg",
			"gif",
			"webp",
			"svg",
			"ico"
		].includes(e);
	}
	return false;
}
function uniqueCandidate(original, taken) {
	if (!taken.has(original)) return original;
	const i = original.lastIndexOf(".");
	const stem = i > 0 ? original.slice(0, i) : original;
	const ext = i > 0 ? original.slice(i) : "";
	let n = 1;
	while (n < 500) {
		const next = `${stem} (${n})${ext}`;
		if (!taken.has(next)) return next;
		n += 1;
	}
	return `${stem}-${Date.now()}${ext}`;
}
function tokenizeQuery(query) {
	return query.trim().toLowerCase().split(/[\s/_.-]+/).filter((t) => t.length > 0).slice(0, 8);
}
function scoreMatch(query, ...fields) {
	const q = query.trim().toLowerCase();
	if (!q) return 0;
	let best = 0;
	const tokens = tokenizeQuery(q);
	for (let fi = 0; fi < fields.length; fi++) {
		const field = fields[fi];
		if (!field) continue;
		const t = field.toLowerCase();
		const weight = fi === 0 ? 1 : fi === 1 ? .85 : .7;
		if (t === q) best = Math.max(best, 100 * weight);
		else if (t.startsWith(q)) best = Math.max(best, 86 * weight);
		else if (t.includes(q)) best = Math.max(best, 62 * weight);
		else if (fuzzyIncludes(t, q)) best = Math.max(best, 34 * weight);
		if (tokens.length > 1) {
			let hit = 0;
			for (const tok of tokens) if (t === tok) hit += 18;
			else if (t.startsWith(tok) || t.includes(tok)) hit += 10;
			best = Math.max(best, Math.min(90, hit) * weight);
		}
	}
	return Math.round(best);
}
function rankHit(query, hit, extras = {}) {
	let score = scoreMatch(query, hit.title, hit.path, hit.subtitle, ...hit.tags || []);
	if (extras.kindBoost) score += extras.kindBoost;
	if (hit.kind === "app") score += 4;
	if (hit.kind === "file" || hit.kind === "folder") score += 2;
	if (extras.recencyMs != null && extras.recencyMs > 0) {
		const hours = extras.recencyMs / 36e5;
		if (hours < 24) score += 12;
		else if (hours < 168) score += 6;
		else if (hours < 720) score += 2;
	}
	return score;
}
function fuzzyIncludes(hay, needle) {
	let i = 0;
	for (const ch of hay) {
		if (ch === needle[i]) i += 1;
		if (i >= needle.length) return true;
	}
	return false;
}
function parseTags(raw) {
	if (!raw) return [];
	try {
		const v = JSON.parse(raw);
		return Array.isArray(v) ? v.map((x) => String(x).trim().toLowerCase()).filter(Boolean) : [];
	} catch {
		return String(raw).split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
	}
}
function toJson(value) {
	return JSON.stringify(value ?? null);
}
function fromJson(raw, fallback) {
	if (!raw) return fallback;
	try {
		return JSON.parse(raw);
	} catch {
		return fallback;
	}
}
var DEFAULT_SETTINGS = {
	accentColor: "#3B82F6",
	wallpaper: "aurora",
	reduceMotion: false,
	dockMagnify: true,
	dockPosition: "bottom",
	clockFormat: "24h",
	theme: "midnight",
	snapWindows: true,
	showDesktopIcons: true,
	notificationsEnabled: true,
	browserNotifications: false,
	aiConfirmMutations: true,
	aiModel: "gemini-4-hydrogen",
	editorWordWrap: true,
	editorFontSize: 13,
	editorTabSize: 2,
	highContrast: false,
	largePointer: false,
	compactDock: false,
	defaultWorkspace: null,
	privacyStoreSearch: true,
	desktopGrid: 92,
	mobileSingleWindow: true,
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
	wallpaperDim: .18,
	customThemes: [],
	autoThemeLight: "daylight",
	autoThemeDark: "midnight",
	themeScheduleEnabled: false,
	themeLightAt: "07:00",
	themeDarkAt: "19:30",
	showWidgets: true,
	widgetClock: true,
	widgetAgenda: true,
	widgetTasks: true,
	widgetNotes: true,
	widgetSystem: true,
	menuBarStyle: "full",
	lockPinHash: null,
	autoLockMinutes: 0,
	soundEnabled: false,
	soundVolume: .35,
	doNotDisturb: false,
	quietHoursEnabled: false,
	quietFrom: "22:00",
	quietTo: "07:00",
	calendarFirstDay: 0,
	compactLists: false,
	onboardingDone: false,
	seenWhatsNew: null
};
function formatBytes(n) {
	if (n < 1024) return `${n} B`;
	if (n < 1048576) return `${(n / 1024).toFixed(1)} KB`;
	return `${(n / 1024 / 1024).toFixed(1)} MB`;
}
/** One clock format for the whole OS, so the menu bar and widgets always agree. */
function formatClock(date, mode = "24h") {
	return new Intl.DateTimeFormat(void 0, {
		hour: "2-digit",
		minute: "2-digit",
		hour12: mode === "12h"
	}).format(date);
}
/** Long weekday date used by the lock screen and clock widget. */
function formatLongDate(date) {
	return new Intl.DateTimeFormat(void 0, {
		weekday: "long",
		month: "long",
		day: "numeric"
	}).format(date);
}
export { scoreMatch as C, uniqueCandidate as E, safeName as S, uid as T, mimeFromName as _, OS_VERSION as a, parseTags as b, formatBytes as c, fromJson as d, isDescendantPath as f, joinPath as g, isTextMime as h, MAX_STORAGE_BYTES as i, formatClock as l, isSystemPath as m, MAX_FILES_PER_USER as n, basename as o, isImageMime as p, MAX_FILE_SIZE_BYTES as r, extOf as s, DEFAULT_SETTINGS as t, formatLongDate as u, normalizePath as v, toJson as w, rankHit as x, parentPath as y };

//# sourceMappingURL=core-Bo3BzTQ8.js.map