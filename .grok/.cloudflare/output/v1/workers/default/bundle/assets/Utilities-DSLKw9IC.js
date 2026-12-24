import { a as __toESM } from "./rolldown-runtime-8HltpAfk.js";
import { t as require_react } from "./react-B5eH_tO4.js";
import { B as deleteWorkspaceFn, Lt as statsFn, M as decode, Mt as searchHistoryFn, Pt as setAppEnabledFn, Q as listAppsFn, Rt as switchWorkspaceFn, U as enqueueJobFn, Xt as zipExtractFn, Zt as zipListFn, _ as cancelJobFn, b as clipboardListFn, dt as loadLayoutFn, et as listDirFn, j as createWorkspaceFn, jt as searchFn, qt as workspacesFn, rt as listJobsFn, t as activityFn, ut as loadDesktopFn, x as clipboardPushFn, y as clipboardClearFn, yt as readFileFn } from "./api-BX-zDPjQ.js";
import { a as OS_VERSION } from "./core-Bo3BzTQ8.js";
import { n as safeBlobMime, t as classifyViewer } from "./viewer-DH88Xf4n.js";
import { t as AppGlyph } from "./icons-DC7fceBa.js";
import { n as useOs } from "./store-ClkXN1kM.js";
import { i as errMsg, n as GhostBtn, r as Toolbar, t as Empty } from "./ui-DfrYH4Ob.js";
import { t as require_jsx_runtime } from "./jsx-runtime-bU5jbIfY.js";
// src/apps/Utilities.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function CalculatorApp() {
	const [expr, setExpr] = (0, import_react.useState)("");
	const [hist, setHist] = (0, import_react.useState)([]);
	function apply(k) {
		if (k === "C") return setExpr("");
		if (k === "⌫") return setExpr((e) => e.slice(0, -1));
		if (k === "=") {
			try {
				const v = evaluate(expr);
				setHist((h) => [`${expr} = ${v}`, ...h].slice(0, 12));
				setExpr(String(v));
			} catch {
				setExpr("Error");
			}
			return;
		}
		setExpr((e) => e === "Error" ? k : e + k);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-2 min-h-14 rounded-xl bg-scrim px-3 py-2 text-right font-mono text-2xl",
				children: expr || "0"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-4 gap-2",
				children: [
					"7",
					"8",
					"9",
					"/",
					"4",
					"5",
					"6",
					"*",
					"1",
					"2",
					"3",
					"-",
					"0",
					".",
					"=",
					"+",
					"C",
					"⌫",
					"(",
					")"
				].map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "rounded-xl bg-surface-1 py-3 text-lg hover:bg-surface-2",
					onClick: () => apply(k),
					children: k
				}, k))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 space-y-1 overflow-auto text-xs text-muted",
				children: hist.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: h }, h))
			})
		]
	});
}
function evaluate(input) {
	const tokens = input.match(/\d+\.?\d*|[+\-*/()]/g);
	if (!tokens || tokens.join("") !== input.replace(/\s/g, "")) throw new Error("bad");
	let i = 0;
	function peek() {
		return tokens[i];
	}
	function eat() {
		return tokens[i++];
	}
	function num() {
		const t = eat();
		if (t === "(") {
			const v = add();
			if (eat() !== ")") throw new Error("paren");
			return v;
		}
		if (t === "-") return -num();
		const n = Number(t);
		if (!Number.isFinite(n)) throw new Error("num");
		return n;
	}
	function mul() {
		let v = num();
		while (peek() === "*" || peek() === "/") {
			const op = eat();
			const r = num();
			v = op === "*" ? v * r : v / r;
		}
		return v;
	}
	function add() {
		let v = mul();
		while (peek() === "+" || peek() === "-") {
			const op = eat();
			const r = mul();
			v = op === "+" ? v + r : v - r;
		}
		return v;
	}
	const v = add();
	if (i !== tokens.length) throw new Error("trail");
	if (!Number.isFinite(v)) throw new Error("nan");
	return v;
}
function ClockApp() {
	const [now, setNow] = (0, import_react.useState)(/* @__PURE__ */ new Date());
	const [tab, setTab] = (0, import_react.useState)("clock");
	const [secs, setSecs] = (0, import_react.useState)(300);
	const [left, setLeft] = (0, import_react.useState)(null);
	const [lap, setLap] = (0, import_react.useState)(0);
	const [running, setRunning] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const t = window.setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
		return () => window.clearInterval(t);
	}, []);
	(0, import_react.useEffect)(() => {
		if (left == null) return;
		if (left <= 0) {
			setLeft(null);
			return;
		}
		const t = window.setTimeout(() => setLeft((x) => x == null ? x : x - 1), 1e3);
		return () => window.clearTimeout(t);
	}, [left]);
	(0, import_react.useEffect)(() => {
		if (!running) return;
		const t = window.setInterval(() => setLap((x) => x + 1), 1e3);
		return () => window.clearInterval(t);
	}, [running]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 flex gap-2",
				children: [
					"clock",
					"timer",
					"stop",
					"world"
				].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: () => setTab(t),
					children: t
				}, t))
			}),
			tab === "clock" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-display text-5xl tabular-nums",
				children: now.toLocaleTimeString()
			}) : null,
			tab === "timer" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "number",
					value: secs,
					onChange: (e) => setSecs(Number(e.target.value)),
					className: "mb-2 w-28 rounded-lg border border-line bg-surface-1 px-2 py-1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "font-display text-4xl",
					children: [left ?? secs, "s"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: () => setLeft(secs),
					children: "Start"
				})
			] }) : null,
			tab === "stop" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "font-display text-4xl tabular-nums",
					children: [lap, "s"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: () => setRunning((r) => !r),
					children: running ? "Pause" : "Start"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: () => {
						setRunning(false);
						setLap(0);
					},
					children: "Reset"
				})
			] }) : null,
			tab === "world" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: [
					"UTC",
					"America/New_York",
					"Europe/London",
					"Asia/Kolkata",
					"Asia/Tokyo",
					"Australia/Sydney"
				].map((z) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: z }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular-nums",
						children: now.toLocaleTimeString(void 0, { timeZone: z })
					})]
				}, z))
			}) : null
		]
	});
}
function ClipboardApp() {
	const [items, setItems] = (0, import_react.useState)([]);
	async function refresh() {
		setItems(await clipboardListFn());
	}
	(0, import_react.useEffect)(() => {
		refresh();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Toolbar, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
			onClick: async () => {
				try {
					const t = await navigator.clipboard.readText();
					await clipboardPushFn({ data: { text: t } });
					await refresh();
				} catch {}
			},
			children: "Capture"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
			danger: true,
			onClick: async () => {
				await clipboardClearFn();
				await refresh();
			},
			children: "Clear"
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-h-0 flex-1 overflow-auto p-2 space-y-2",
			children: [!items.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
				title: "No clipboard history",
				body: "Copy text in Trosmos, then Capture. Browser permission is required."
			}) : null, items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "block w-full rounded-xl bg-surface-1 p-2 text-left text-sm",
				onClick: () => void navigator.clipboard.writeText(it.text),
				children: it.text.slice(0, 400)
			}, it.id))]
		})]
	});
}
function HelpApp() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "h-full overflow-auto p-5 text-sm leading-relaxed",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "font-display text-2xl",
				children: ["Trosmos OS ", OS_VERSION]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: "A web operating environment: windows, a virtual filesystem, apps, and a capability-gated AI copilot."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-4 font-medium",
				children: "Shortcuts"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-1 space-y-1 text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Ctrl/⌘ K — command palette" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Ctrl/⌘ / — Trosmos AI" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Ctrl/⌘ ↑ — Mission Control" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Alt Tab — window switcher" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Esc — close overlay or focused window" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Ctrl/⌘ S — save in Editor" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Ctrl/⌘ F — find in Editor" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Ctrl/⌘ 1–7 — dock apps" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Ctrl/⌘ Alt ←/→ — snap focused window" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Ctrl/⌘ Alt Q — tile visible windows" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Ctrl/⌘ L — lock session" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Ctrl/⌘ Alt 1–3 — switch workspaces" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Files: drag items onto the desktop; rubber-band select icons" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Editor: tabs, find/replace, syntax overlay" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Notes: [[wiki links]], folders, backlinks, markdown export" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Tasks: kanban, recurrence, schedule onto Calendar" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-4 font-medium",
				children: "Honest limits"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-1 space-y-1 text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "The Terminal is a Trosmos shell, not Linux." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Atlas can only embed sites that allow iframes." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Uploads are capped at 1.5 MB per file." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Jobs run while you use Trosmos, not as a always-on worker." })
				]
			})
		]
	});
}
function PhotosApp({ payload }) {
	const [src, setSrc] = (0, import_react.useState)(null);
	const [err, setErr] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const path = typeof payload?.path === "string" ? payload.path : null;
		if (!path) return;
		readFileFn({ data: { path } }).then((raw) => {
			const f = decode(raw);
			if (f.encoding !== "base64" && !f.mimeType?.startsWith("image/") && !f.path.endsWith(".svg")) setSrc(`data:image/svg+xml,${encodeURIComponent(f.content)}`);
			else {
				const mime = f.mimeType || "image/png";
				setSrc(`data:${mime};base64,${f.encoding === "base64" ? f.content : btoa(f.content)}`);
			}
		}).catch((e) => setErr(errMsg(e)));
	}, [payload?.path]);
	if (err) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "Could not open image",
		body: err
	});
	if (!src) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "Photos",
		body: "Open an image from Files."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid h-full place-items-center bg-scrim p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src,
			alt: "Preview",
			className: "max-h-full max-w-full object-contain"
		})
	});
}
/**
* Safe document viewer (A1/W2.1). File contents are untrusted: HTML/SVG/JS
* are shown as inert source text, PDFs render in a fully sandboxed iframe
* with a forced PDF blob type, raster images via `<img>`, media via media
* elements, and everything else is download-only. See viewer.ts.
*/
function ViewerApp({ payload }) {
	const [file, setFile] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const path = typeof payload?.path === "string" ? payload.path : null;
	(0, import_react.useEffect)(() => {
		if (!path) return;
		let alive = true;
		setError(null);
		setFile(null);
		readFileFn({ data: { path } }).then((raw) => {
			if (alive) setFile(decode(raw));
		}).catch((e) => {
			if (alive) setError(errMsg(e));
		});
		return () => {
			alive = false;
		};
	}, [path]);
	const kind = file ? classifyViewer(file.mimeType, file.path || path || "") : "download";
	const [url, setUrl] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!file || kind === "text") {
			setUrl(null);
			return;
		}
		const type = safeBlobMime(file.mimeType, file.path || "", kind);
		const blob = file.encoding === "base64" ? b64blob(file.content, type) : new Blob([file.content], { type });
		const objectUrl = URL.createObjectURL(blob);
		setUrl(objectUrl);
		return () => URL.revokeObjectURL(objectUrl);
	}, [file, kind]);
	if (!path) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "Viewer",
		body: "Open a PDF, image or document from Files."
	});
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "Could not open this file",
		body: `${path} — ${error}`
	});
	if (!file) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "Viewer",
		body: `Loading ${path}…`
	});
	const openInEditor = () => useOs.getState().openApp("editor", { path: file.path || path });
	const download = () => {
		const type = kind === "pdf" || kind === "image" ? safeBlobMime(file.mimeType, file.path || "", kind) : "application/octet-stream";
		const blob = file.encoding === "base64" ? b64blob(file.content, type) : new Blob([file.content], { type });
		const objectUrl = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = objectUrl;
		a.download = (file.path || path).split("/").pop() || "download";
		a.click();
		window.setTimeout(() => URL.revokeObjectURL(objectUrl), 4e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0 flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Toolbar, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "min-w-0 flex-1 truncate text-xs text-muted",
				children: file.path || path
			}),
			kind === "text" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
				onClick: openInEditor,
				children: "Open in Editor"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
				onClick: download,
				children: "Download"
			})
		] }), kind === "pdf" && url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
			title: "Document",
			src: url,
			sandbox: "",
			referrerPolicy: "no-referrer",
			className: "min-h-0 flex-1 bg-surface-1"
		}) : kind === "image" && url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid min-h-0 flex-1 place-items-center overflow-auto bg-surface-1 p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: url,
				alt: file.name || file.path || path,
				className: "max-h-full max-w-full object-contain"
			})
		}) : kind === "audio" && url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid flex-1 place-items-center p-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
				src: url,
				controls: true,
				className: "w-full max-w-md"
			})
		}) : kind === "video" && url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid min-h-0 flex-1 place-items-center bg-black p-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				src: url,
				controls: true,
				className: "max-h-full max-w-full"
			})
		}) : kind === "text" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-h-0 flex-1 overflow-auto bg-surface-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "border-b border-line px-3 py-1 text-[11px] text-faint",
				children: "Shown as source text. HTML, SVG and scripts are never executed in the Viewer."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "p-3 font-mono text-xs whitespace-pre-wrap",
				children: file.content
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "Download to open",
			body: `${file.path || path} (${file.mimeType || "unknown type"}) cannot be previewed safely here. Download it to open with a suitable app.`
		})]
	});
}
function ArchiveApp({ payload }) {
	const [info, setInfo] = (0, import_react.useState)("Open a .zip from Files to list and extract it into Downloads.");
	const [entries, setEntries] = (0, import_react.useState)([]);
	const [path, setPath] = (0, import_react.useState)(typeof payload?.path === "string" ? payload.path : null);
	const [error, setError] = (0, import_react.useState)(null);
	const [status, setStatus] = (0, import_react.useState)(null);
	async function load(p) {
		setError(null);
		try {
			const listed = decode(await zipListFn({ data: { path: p } }));
			setPath(p);
			setEntries(listed.entries);
			setInfo(`${listed.name} · ${listed.size} bytes stored · ${listed.uncompressed} uncompressed · ${listed.entries.length} entries${listed.skipped.length ? ` · skipped ${listed.skipped.length}` : ""}`);
		} catch (e) {
			setError(errMsg(e));
		}
	}
	(0, import_react.useEffect)(() => {
		if (typeof payload?.path === "string") load(payload.path);
	}, [payload?.path]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0 flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Toolbar, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "min-w-0 flex-1 truncate text-xs text-muted",
				children: info
			}), path ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
				onClick: async () => {
					try {
						await zipExtractFn({ data: {
							path,
							dest: "/Home/Downloads"
						} });
						setStatus("Extract queued. Check System Monitor for progress, then open Files → Downloads.");
					} catch (e) {
						setError(errMsg(e));
					}
				},
				children: "Extract to Downloads"
			}) : null] }),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 text-sm text-danger",
				children: error
			}) : null,
			status ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 text-sm text-success",
				children: status
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-0 flex-1 overflow-auto p-3 text-sm",
				children: [!entries.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
					title: "Archives",
					body: "Open a .zip from Files. Listing reads the stored archive; extract runs as a job."
				}) : null, entries.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between border-b border-line py-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: e.isDir ? `${e.path}/` : e.path
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-faint",
						children: e.isDir ? "folder" : `${e.size} B`
					})]
				}, e.path))]
			})
		]
	});
}
function MediaApp({ payload }) {
	const [url, setUrl] = (0, import_react.useState)(null);
	const [mime, setMime] = (0, import_react.useState)("video/mp4");
	(0, import_react.useEffect)(() => {
		const path = typeof payload?.path === "string" ? payload.path : null;
		if (!path) return;
		let alive = true;
		let objectUrl = null;
		readFileFn({ data: { path } }).then((raw) => {
			if (!alive) return;
			const f = decode(raw);
			const blob = f.encoding === "base64" ? b64blob(f.content, f.mimeType || "application/octet-stream") : new Blob([f.content]);
			objectUrl = URL.createObjectURL(blob);
			setMime(f.mimeType || "video/mp4");
			setUrl(objectUrl);
		});
		return () => {
			alive = false;
			if (objectUrl) URL.revokeObjectURL(objectUrl);
		};
	}, [payload?.path]);
	if (!url) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "Media",
		body: "Open an audio or video file from Files."
	});
	if (mime.startsWith("audio/")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid h-full place-items-center p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
			src: url,
			controls: true,
			className: "w-full"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid h-full place-items-center bg-black",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
			src: url,
			controls: true,
			className: "max-h-full max-w-full"
		})
	});
}
function BrowserApp() {
	const [url, setUrl] = (0, import_react.useState)("https://docs.x.ai");
	const [loaded, setLoaded] = (0, import_react.useState)(url);
	const [error, setError] = (0, import_react.useState)(null);
	/** Only http(s) pages may be embedded, and never Trosmos itself. */
	function atlasTarget(input) {
		let next = input.trim();
		if (!next) return null;
		if (!/^https?:\/\//i.test(next)) next = "https://" + next;
		try {
			const parsed = new URL(next);
			if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
			if (typeof window !== "undefined" && parsed.origin === window.location.origin) return null;
			return parsed.toString();
		} catch {
			return null;
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0 flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex gap-2 border-b border-line p-2",
				onSubmit: (e) => {
					e.preventDefault();
					const next = atlasTarget(url);
					if (!next) {
						setError("That address cannot be embedded. Use an http(s) page other than Trosmos itself.");
						return;
					}
					setError(null);
					setLoaded(next);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: url,
						onChange: (e) => setUrl(e.target.value),
						className: "min-w-0 flex-1 rounded-lg border border-line bg-surface-1 px-2 py-1 text-sm",
						"aria-label": "Address"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
						type: "submit",
						children: "Go"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: loaded,
						target: "_blank",
						rel: "noreferrer noopener",
						className: "inline-flex items-center rounded-lg border border-line bg-surface-1 px-2 py-1 text-sm hover:bg-surface-2",
						"aria-label": "Open current page in a new tab",
						children: "Open externally"
					})
				]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 py-1 text-[11px] text-danger",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 py-1 text-[11px] text-faint",
				children: "Atlas is sandboxed. Many sites block embedding; that is a browser security rule, not a Trosmos bug."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
				title: "Atlas",
				src: loaded,
				sandbox: "allow-scripts allow-forms allow-popups",
				referrerPolicy: "no-referrer",
				className: "min-h-0 flex-1 bg-surface-1"
			})
		]
	});
}
function SearchApp() {
	const [q, setQ] = (0, import_react.useState)("");
	const [hits, setHits] = (0, import_react.useState)([]);
	const [hist, setHist] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		searchHistoryFn().then((h) => setHist(h));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			value: q,
			autoFocus: true,
			onChange: (e) => setQ(e.target.value),
			onKeyDown: async (e) => {
				if (e.key === "Enter" && q.trim()) {
					const res = decode(await searchFn({ data: { query: q } }), { results: [] });
					setHits(res.results);
				}
			},
			placeholder: "Search files, notes, tasks, apps…",
			className: "rounded-xl border border-line bg-surface-1 px-3 py-2"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 min-h-0 flex-1 overflow-auto space-y-1",
			children: [hits.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "block w-full rounded-xl px-3 py-2 text-left hover:bg-surface-1",
				onClick: () => {
					if (h.kind === "app") useOs.getState().openApp(h.id);
					else if (h.kind === "note") useOs.getState().openApp("notes", { noteId: h.id });
					else if (h.kind === "task") useOs.getState().openApp("tasks", { taskId: h.id });
					else if (h.kind === "event") useOs.getState().openApp("calendar", { eventId: h.id });
					else if (h.kind === "setting") useOs.getState().openApp("settings");
					else if (h.path) useOs.getState().openApp("files", { path: h.path });
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs uppercase text-faint",
						children: h.kind
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: h.title }),
					h.subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-muted",
						children: h.subtitle
					}) : null
				]
			}, h.kind + h.id)), !hits.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-xs text-muted",
				children: ["Recent: ", hist.map((h) => h.query).join(" · ") || "none yet"]
			}) : null]
		})]
	});
}
function MonitorApp() {
	const [stats, setStats] = (0, import_react.useState)(null);
	const [jobs, setJobs] = (0, import_react.useState)([]);
	const [mem, setMem] = (0, import_react.useState)(null);
	async function refresh() {
		setStats(decode(await statsFn()));
		setJobs(await listJobsFn());
		setMem(performance.memory?.usedJSHeapSize ?? null);
	}
	(0, import_react.useEffect)(() => {
		refresh();
		const t = window.setInterval(() => void refresh(), 4e3);
		return () => window.clearInterval(t);
	}, []);
	const pct = stats ? Math.min(100, Math.round(stats.used / stats.limit * 100)) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "h-full overflow-auto p-4 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl",
				children: "System Monitor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-1 text-sm text-muted",
					children: [
						"Storage ",
						pct,
						"%"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-2 overflow-hidden rounded-full bg-surface-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full bg-[var(--accent)]",
						style: { width: `${pct}%` }
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-xs text-faint",
					children: [
						stats?.used,
						" / ",
						stats?.limit,
						" bytes · ",
						stats?.files,
						" files"
					]
				})
			] }),
			mem != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"JS heap ",
					(mem / 1048576).toFixed(1),
					" MB (browser-reported)"
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: () => void enqueueJobFn({ data: {
						type: "inspect_folder",
						title: "Inspect Home",
						payload: { path: "/Home" }
					} }).then(refresh),
					children: "Queue inspect"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: () => void refresh(),
					children: "Refresh"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: jobs.map((j) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-surface-1 p-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: j.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted",
								children: j.status
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 h-1 rounded-full bg-surface-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full bg-emerald-400",
								style: { width: `${Math.round((j.progress || 0) * 100)}%` }
							})
						}),
						j.status === "pending" || j.status === "running" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
							onClick: () => void cancelJobFn({ data: { id: j.id } }).then(refresh),
							children: "Cancel"
						}) : null,
						j.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-danger",
							children: j.error
						}) : null
					]
				}, j.id))
			})
		]
	});
}
function ActivityApp() {
	const [data, setData] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		activityFn().then((d) => setData(d));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "h-full overflow-auto p-4 space-y-3 text-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl",
				children: "Activity"
			}),
			(data?.recent)?.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "block w-full rounded-lg px-2 py-1 text-left text-muted hover:bg-surface-1",
				onClick: () => {
					if (r.kind === "note" && r.ref) useOs.getState().openApp("notes", { noteId: r.ref });
					else if (r.kind === "task" && r.ref) useOs.getState().openApp("tasks", { taskId: r.ref });
					else if (r.path) useOs.getState().openApp("files", { path: r.path });
				},
				children: [
					r.title,
					" · ",
					r.path
				]
			}, i)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "pt-2 font-medium",
				children: "Audit"
			}),
			(data?.audit)?.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-xs text-faint",
				children: [
					a.action,
					" · ",
					new Date(a.created_at).toLocaleString(),
					a.resource ? ` · ${a.resource}` : ""
				]
			}, i))
		]
	});
}
function WorkspacesApp() {
	const [list, setList] = (0, import_react.useState)([]);
	async function refresh() {
		setList(await workspacesFn());
	}
	(0, import_react.useEffect)(() => {
		refresh();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "h-full overflow-auto p-4 space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toolbar, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
			onClick: async () => {
				const name = window.prompt("Workspace name", "Studio");
				if (!name) return;
				await createWorkspaceFn({ data: { name } });
				await refresh();
			},
			children: "New"
		}) }), list.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between rounded-xl bg-surface-1 p-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-medium",
				children: w.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-xs text-muted",
				children: w.is_active === true || w.is_active === "t" ? "Active" : ""
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: async () => {
						await switchWorkspaceFn({ data: { id: w.id } });
						useOs.getState().setWorkspace(w.id);
						const [layout, desk] = await Promise.all([loadLayoutFn({ data: { workspaceId: w.id } }), loadDesktopFn({ data: { workspaceId: w.id } }).catch(() => null)]);
						if (Array.isArray(layout) && layout.length) useOs.getState().hydrateLayout(layout);
						else useOs.getState().hydrateLayout([]);
						if (desk) {
							const d = decode(desk);
							if (d.icons?.length) useOs.getState().setIcons(d.icons);
							if (d.dock?.length) useOs.getState().setDock(d.dock);
							useOs.getState().setWallpaperOverride(d.wallpaper ?? null);
						}
						await refresh();
					},
					children: "Switch"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					danger: true,
					onClick: async () => {
						await deleteWorkspaceFn({ data: { id: w.id } });
						await refresh();
					},
					children: "Delete"
				})]
			})]
		}, w.id))]
	});
}
function AppsLibrary() {
	const [apps, setApps] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		listAppsFn().then((rows) => setApps(decode(rows, [])));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-full overflow-auto p-4 grid grid-cols-1 gap-3 sm:grid-cols-2",
		children: apps.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "rounded-2xl border border-line bg-surface-1 p-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
						id: a.id,
						icon: a.icon,
						size: 16
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-medium",
						children: a.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-muted",
						children: [
							a.category,
							" · ",
							a.offline
						]
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: a.description
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
						onClick: () => useOs.getState().openApp(a.id),
						children: "Open"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
						onClick: async () => {
							setApps(decode(await setAppEnabledFn({ data: {
								appId: a.id,
								enabled: !a.enabled
							} }), []));
						},
						children: a.enabled ? "Disable" : "Enable"
					})]
				})
			]
		}, a.id))
	});
}
function DeveloperApp() {
	const [path, setPath] = (0, import_react.useState)("/Home");
	const [out, setOut] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Toolbar, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: path,
				onChange: (e) => setPath(e.target.value),
				className: "min-w-0 flex-1 rounded-lg border border-line bg-surface-1 px-2 py-1 text-sm"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
				onClick: async () => {
					const items = await listDirFn({ data: { path } });
					setOut(JSON.stringify(items, null, 2));
				},
				children: "List"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "min-h-0 flex-1 overflow-auto p-2 text-xs text-muted",
				children: out || "Inspect a directory JSON payload."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-faint",
				children: "Capabilities are enforced on the server. Client calls without a session fail closed."
			})
		]
	});
}
function b64blob(b64, mime) {
	const bin = atob(b64);
	const bytes = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
	return new Blob([bytes], { type: mime });
}
export { ActivityApp, AppsLibrary, ArchiveApp, BrowserApp, CalculatorApp, ClipboardApp, ClockApp, DeveloperApp, HelpApp, MediaApp, MonitorApp, PhotosApp, SearchApp, ViewerApp, WorkspacesApp };

//# sourceMappingURL=Utilities-DSLKw9IC.js.map