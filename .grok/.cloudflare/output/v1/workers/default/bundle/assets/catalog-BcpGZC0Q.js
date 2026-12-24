// src/lib/trosmos/catalog.ts
var APP_CATALOG = [
	{
		id: "ai",
		name: "Trosmos AI",
		description: "Capability-aware OS copilot powered by Grok",
		category: "System",
		icon: "sparkles",
		version: "6.0",
		singleton: true,
		defaultSize: {
			w: 440,
			h: 580
		},
		minSize: {
			w: 320,
			h: 400
		},
		capabilities: ["ai:tool", "vfs:read"],
		dock: true,
		keywords: [
			"copilot",
			"assistant",
			"chat",
			"grok"
		],
		offline: "online"
	},
	{
		id: "files",
		name: "Files",
		description: "Virtual filesystem with bulk actions, shares, tags, comments, and archives",
		category: "System",
		icon: "folder",
		version: "6.0",
		singleton: false,
		defaultSize: {
			w: 860,
			h: 560
		},
		minSize: {
			w: 480,
			h: 320
		},
		capabilities: ["vfs:read", "vfs:write"],
		dock: true,
		keywords: [
			"vfs",
			"folders",
			"documents"
		],
		offline: "partial"
	},
	{
		id: "editor",
		name: "Editor",
		description: "Text and code editor with tabs, search, and autosave",
		category: "Developer",
		icon: "file-code",
		version: "6.0",
		singleton: true,
		defaultSize: {
			w: 900,
			h: 620
		},
		minSize: {
			w: 480,
			h: 320
		},
		capabilities: ["vfs:read", "vfs:write"],
		dock: true,
		keywords: [
			"code",
			"text",
			"markdown"
		],
		offline: "partial"
	},
	{
		id: "terminal",
		name: "Terminal",
		description: "Trosmos shell â€” filesystem, jobs, and OS commands (not a host shell)",
		category: "Developer",
		icon: "square-terminal",
		version: "6.0",
		singleton: false,
		defaultSize: {
			w: 760,
			h: 480
		},
		minSize: {
			w: 420,
			h: 280
		},
		capabilities: [
			"vfs:read",
			"vfs:write",
			"ai:tool"
		],
		dock: true,
		keywords: [
			"shell",
			"cli",
			"command"
		],
		offline: "partial"
	},
	{
		id: "notes",
		name: "Notes",
		description: "Workspace notes with VFS-backed markdown",
		category: "Productivity",
		icon: "sticky-note",
		version: "6.0",
		singleton: true,
		defaultSize: {
			w: 820,
			h: 560
		},
		minSize: {
			w: 480,
			h: 320
		},
		capabilities: ["vfs:read", "vfs:write"],
		dock: true,
		keywords: [
			"memo",
			"markdown",
			"write"
		],
		offline: "partial"
	},
	{
		id: "tasks",
		name: "Tasks",
		description: "Tasks, subtasks, due dates, and reminders",
		category: "Productivity",
		icon: "check-square",
		version: "6.0",
		singleton: true,
		defaultSize: {
			w: 760,
			h: 540
		},
		minSize: {
			w: 420,
			h: 320
		},
		capabilities: ["ai:tool"],
		dock: true,
		keywords: [
			"todo",
			"reminders",
			"planning"
		],
		offline: "partial"
	},
	{
		id: "calendar",
		name: "Calendar",
		description: "Day, week, and month views with task integration",
		category: "Productivity",
		icon: "calendar",
		version: "6.0",
		singleton: true,
		defaultSize: {
			w: 920,
			h: 620
		},
		minSize: {
			w: 520,
			h: 400
		},
		capabilities: ["ai:tool"],
		dock: false,
		keywords: [
			"events",
			"agenda",
			"schedule"
		],
		offline: "partial"
	},
	{
		id: "settings",
		name: "Settings",
		description: "Appearance, desktop, privacy, AI, and account",
		category: "System",
		icon: "settings",
		version: "6.0",
		singleton: true,
		defaultSize: {
			w: 780,
			h: 560
		},
		minSize: {
			w: 480,
			h: 360
		},
		capabilities: ["ai:tool"],
		dock: true,
		keywords: [
			"prefs",
			"theme",
			"account"
		],
		offline: "partial"
	},
	{
		id: "monitor",
		name: "System Monitor",
		description: "Storage, jobs, sessions, and runtime diagnostics",
		category: "System",
		icon: "activity",
		version: "6.0",
		singleton: true,
		defaultSize: {
			w: 720,
			h: 500
		},
		minSize: {
			w: 420,
			h: 320
		},
		capabilities: ["ai:tool"],
		dock: false,
		keywords: [
			"cpu",
			"storage",
			"jobs",
			"health"
		],
		offline: "online"
	},
	{
		id: "search",
		name: "Search",
		description: "Unified search across files, notes, tasks, apps, and settings",
		category: "System",
		icon: "search",
		version: "6.0",
		singleton: true,
		defaultSize: {
			w: 640,
			h: 520
		},
		minSize: {
			w: 400,
			h: 320
		},
		capabilities: ["vfs:read"],
		dock: false,
		keywords: [
			"find",
			"spotlight",
			"query"
		],
		offline: "partial"
	},
	{
		id: "photos",
		name: "Photos",
		description: "Image viewer for VFS pictures",
		category: "Media",
		icon: "image",
		version: "6.0",
		singleton: false,
		defaultSize: {
			w: 800,
			h: 560
		},
		minSize: {
			w: 360,
			h: 280
		},
		capabilities: ["vfs:read"],
		dock: false,
		keywords: [
			"image",
			"gallery",
			"picture"
		],
		offline: "partial"
	},
	{
		id: "viewer",
		name: "Viewer",
		description: "Document and PDF viewer using the browser engine",
		category: "Media",
		icon: "file-text",
		version: "6.0",
		singleton: false,
		defaultSize: {
			w: 860,
			h: 620
		},
		minSize: {
			w: 400,
			h: 320
		},
		capabilities: ["vfs:read"],
		dock: false,
		keywords: [
			"pdf",
			"document",
			"preview"
		],
		offline: "partial"
	},
	{
		id: "archive",
		name: "Archives",
		description: "Inspect zip archives stored in the VFS",
		category: "Utilities",
		icon: "archive",
		version: "6.0",
		singleton: false,
		defaultSize: {
			w: 640,
			h: 480
		},
		minSize: {
			w: 360,
			h: 280
		},
		capabilities: ["vfs:read"],
		dock: false,
		keywords: ["zip", "compress"],
		offline: "partial"
	},
	{
		id: "calculator",
		name: "Calculator",
		description: "Scientific calculator with history",
		category: "Utilities",
		icon: "calculator",
		version: "6.0",
		singleton: true,
		defaultSize: {
			w: 340,
			h: 540
		},
		minSize: {
			w: 280,
			h: 420
		},
		capabilities: [],
		dock: false,
		keywords: ["math", "scientific"],
		offline: "full"
	},
	{
		id: "clock",
		name: "Clock",
		description: "Clock, timer, stopwatch, and world clocks",
		category: "Utilities",
		icon: "clock",
		version: "6.0",
		singleton: true,
		defaultSize: {
			w: 440,
			h: 480
		},
		minSize: {
			w: 300,
			h: 320
		},
		capabilities: [],
		dock: false,
		keywords: [
			"time",
			"timer",
			"timezone"
		],
		offline: "full"
	},
	{
		id: "clipboard",
		name: "Clipboard",
		description: "Clipboard history for this Trosmos session",
		category: "Utilities",
		icon: "clipboard",
		version: "6.0",
		singleton: true,
		defaultSize: {
			w: 480,
			h: 440
		},
		minSize: {
			w: 320,
			h: 280
		},
		capabilities: [],
		dock: false,
		keywords: ["paste", "history"],
		offline: "full"
	},
	{
		id: "apps",
		name: "App Library",
		description: "Enable, disable, and inspect Trosmos applications",
		category: "System",
		icon: "layout-grid",
		version: "6.0",
		singleton: true,
		defaultSize: {
			w: 760,
			h: 540
		},
		minSize: {
			w: 420,
			h: 360
		},
		capabilities: ["app:install"],
		dock: false,
		keywords: [
			"store",
			"catalog",
			"install"
		],
		offline: "partial"
	},
	{
		id: "activity",
		name: "Activity",
		description: "Recent files, audit trail, and job history",
		category: "System",
		icon: "history",
		version: "6.0",
		singleton: true,
		defaultSize: {
			w: 720,
			h: 520
		},
		minSize: {
			w: 400,
			h: 320
		},
		capabilities: ["ai:tool"],
		dock: false,
		keywords: [
			"log",
			"recent",
			"audit"
		],
		offline: "online"
	},
	{
		id: "workspaces",
		name: "Workspaces",
		description: "Create, switch, and arrange operating environments",
		category: "System",
		icon: "layers",
		version: "6.0",
		singleton: true,
		defaultSize: {
			w: 640,
			h: 480
		},
		minSize: {
			w: 360,
			h: 300
		},
		capabilities: ["ai:tool"],
		dock: false,
		keywords: ["spaces", "desktops"],
		offline: "partial"
	},
	{
		id: "developer",
		name: "Developer",
		description: "API inspector, capability viewer, and diagnostics",
		category: "Developer",
		icon: "bug",
		version: "6.0",
		singleton: true,
		defaultSize: {
			w: 780,
			h: 540
		},
		minSize: {
			w: 420,
			h: 320
		},
		capabilities: ["ai:tool"],
		dock: false,
		keywords: [
			"debug",
			"api",
			"tools"
		],
		offline: "online"
	},
	{
		id: "browser",
		name: "Atlas",
		description: "Sandboxed web browser (sites may block embedding)",
		category: "Internet",
		icon: "globe",
		version: "6.0",
		singleton: true,
		defaultSize: {
			w: 960,
			h: 640
		},
		minSize: {
			w: 480,
			h: 360
		},
		capabilities: [],
		dock: true,
		keywords: [
			"web",
			"http",
			"browse"
		],
		offline: "online"
	},
	{
		id: "media",
		name: "Media",
		description: "Audio and video player for VFS media files",
		category: "Media",
		icon: "play",
		version: "6.0",
		singleton: false,
		defaultSize: {
			w: 720,
			h: 480
		},
		minSize: {
			w: 360,
			h: 280
		},
		capabilities: ["vfs:read"],
		dock: false,
		keywords: [
			"music",
			"video",
			"player"
		],
		offline: "partial"
	},
	{
		id: "help",
		name: "Help",
		description: "Keyboard shortcuts, capabilities, and honest limits",
		category: "System",
		icon: "circle-help",
		version: "6.0",
		singleton: true,
		defaultSize: {
			w: 620,
			h: 520
		},
		minSize: {
			w: 360,
			h: 320
		},
		capabilities: [],
		dock: false,
		keywords: [
			"about",
			"shortcuts",
			"docs"
		],
		offline: "full"
	}
];
var APP_BY_ID = Object.fromEntries(APP_CATALOG.map((a) => [a.id, a]));
function searchApps(q) {
	const s = q.trim().toLowerCase();
	if (!s) return APP_CATALOG;
	return APP_CATALOG.filter((a) => a.name.toLowerCase().includes(s) || a.description.toLowerCase().includes(s) || a.category.toLowerCase().includes(s) || a.id.includes(s) || a.keywords.some((k) => k.includes(s)));
}
var DEFAULT_DOCK = APP_CATALOG.filter((a) => a.dock).map((a) => a.id);
export { searchApps as i, APP_CATALOG as n, DEFAULT_DOCK as r, APP_BY_ID as t };

//# sourceMappingURL=catalog-BcpGZC0Q.js.map