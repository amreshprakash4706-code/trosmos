import { useEffect, useState } from "react";
import { $t as zipExtractFn, Bt as statsFn, C as clipboardPushFn, Ft as searchHistoryFn, G as enqueueJobFn, H as deleteWorkspaceFn, Lt as setAppEnabledFn, N as createWorkspaceFn, P as decode, Pt as searchFn, S as clipboardListFn, Vt as switchWorkspaceFn, Xt as workspacesFn, at as listJobsFn, en as zipListFn, et as listAppsFn, ft as loadDesktopFn, jt as safeArray, n as activityFn, nt as listDirFn, p as asArray, pt as loadLayoutFn, x as clipboardClearFn, xt as readFileFn, y as cancelJobFn } from "./HomeGate-D0xkt2Ty.js";
import { a as OS_VERSION } from "./core-HvINOM8n.js";
import { n as safeBlobMime, t as classifyViewer } from "./viewer-CAbuHVtG.js";
import { l as useOs, n as AppGlyph } from "./Desktop-Dz6E-ybx.js";
import { i as errMsg, n as GhostBtn, r as Toolbar, t as Empty } from "./ui-EtgxDPp0.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/apps/Utilities.tsx
function CalculatorApp() {
	const [expr, setExpr] = useState("");
	const [hist, setHist] = useState([]);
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
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-full flex-col p-3",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "mb-2 min-h-14 rounded-xl bg-scrim px-3 py-2 text-right font-mono text-2xl",
				children: expr || "0"
			}),
			/* @__PURE__ */ jsx("div", {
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
				].map((k) => /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "rounded-xl bg-surface-1 py-3 text-lg hover:bg-surface-2",
					onClick: () => apply(k),
					children: k
				}, k))
			}),
			/* @__PURE__ */ jsx("div", {
				className: "mt-3 space-y-1 overflow-auto text-xs text-muted",
				children: hist.map((h) => /* @__PURE__ */ jsx("div", { children: h }, h))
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
	const [now, setNow] = useState(/* @__PURE__ */ new Date());
	const [tab, setTab] = useState("clock");
	const [secs, setSecs] = useState(300);
	const [left, setLeft] = useState(null);
	const [lap, setLap] = useState(0);
	const [running, setRunning] = useState(false);
	useEffect(() => {
		const t = window.setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
		return () => window.clearInterval(t);
	}, []);
	useEffect(() => {
		if (left == null) return;
		if (left <= 0) {
			setLeft(null);
			return;
		}
		const t = window.setTimeout(() => setLeft((x) => x == null ? x : x - 1), 1e3);
		return () => window.clearTimeout(t);
	}, [left]);
	useEffect(() => {
		if (!running) return;
		const t = window.setInterval(() => setLap((x) => x + 1), 1e3);
		return () => window.clearInterval(t);
	}, [running]);
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-full flex-col p-4",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "mb-3 flex gap-2",
				children: [
					"clock",
					"timer",
					"stop",
					"world"
				].map((t) => /* @__PURE__ */ jsx(GhostBtn, {
					onClick: () => setTab(t),
					children: t
				}, t))
			}),
			tab === "clock" ? /* @__PURE__ */ jsx("div", {
				className: "font-display text-5xl tabular-nums",
				children: now.toLocaleTimeString()
			}) : null,
			tab === "timer" ? /* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsx("input", {
					type: "number",
					value: secs,
					onChange: (e) => setSecs(Number(e.target.value)),
					className: "mb-2 w-28 rounded-lg border border-line bg-surface-1 px-2 py-1"
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "font-display text-4xl",
					children: [left ?? secs, "s"]
				}),
				/* @__PURE__ */ jsx(GhostBtn, {
					onClick: () => setLeft(secs),
					children: "Start"
				})
			] }) : null,
			tab === "stop" ? /* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsxs("div", {
					className: "font-display text-4xl tabular-nums",
					children: [lap, "s"]
				}),
				/* @__PURE__ */ jsx(GhostBtn, {
					onClick: () => setRunning((r) => !r),
					children: running ? "Pause" : "Start"
				}),
				/* @__PURE__ */ jsx(GhostBtn, {
					onClick: () => {
						setRunning(false);
						setLap(0);
					},
					children: "Reset"
				})
			] }) : null,
			tab === "world" ? /* @__PURE__ */ jsx("div", {
				className: "space-y-2",
				children: [
					"UTC",
					"America/New_York",
					"Europe/London",
					"Asia/Kolkata",
					"Asia/Tokyo",
					"Australia/Sydney"
				].map((z) => /* @__PURE__ */ jsxs("div", {
					className: "flex justify-between text-sm",
					children: [/* @__PURE__ */ jsx("span", { children: z }), /* @__PURE__ */ jsx("span", {
						className: "tabular-nums",
						children: now.toLocaleTimeString(void 0, { timeZone: z })
					})]
				}, z))
			}) : null
		]
	});
}
function ClipboardApp() {
	const [items, setItems] = useState([]);
	async function refresh() {
		setItems(await safeArray(clipboardListFn, []));
	}
	useEffect(() => {
		refresh();
	}, []);
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-full flex-col",
		children: [/* @__PURE__ */ jsxs(Toolbar, { children: [/* @__PURE__ */ jsx(GhostBtn, {
			onClick: async () => {
				try {
					const t = await navigator.clipboard.readText();
					await clipboardPushFn({ data: { text: t } });
					await refresh();
				} catch {}
			},
			children: "Capture"
		}), /* @__PURE__ */ jsx(GhostBtn, {
			danger: true,
			onClick: async () => {
				await clipboardClearFn();
				await refresh();
			},
			children: "Clear"
		})] }), /* @__PURE__ */ jsxs("div", {
			className: "min-h-0 flex-1 overflow-auto p-2 space-y-2",
			children: [!items.length ? /* @__PURE__ */ jsx(Empty, {
				title: "No clipboard history",
				body: "Copy text in Trosmos, then Capture. Browser permission is required."
			}) : null, items.map((it) => /* @__PURE__ */ jsx("button", {
				type: "button",
				className: "block w-full rounded-xl bg-surface-1 p-2 text-left text-sm",
				onClick: () => void navigator.clipboard.writeText(it.text),
				children: it.text.slice(0, 400)
			}, it.id))]
		})]
	});
}
function HelpApp() {
	return /* @__PURE__ */ jsxs("div", {
		className: "h-full overflow-auto p-5 text-sm leading-relaxed",
		children: [
			/* @__PURE__ */ jsxs("h2", {
				className: "font-display text-2xl",
				children: ["Trosmos OS ", OS_VERSION]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-2 text-muted",
				children: "A web operating environment: windows, a virtual filesystem, apps, and a capability-gated AI copilot."
			}),
			/* @__PURE__ */ jsx("h3", {
				className: "mt-4 font-medium",
				children: "Shortcuts"
			}),
			/* @__PURE__ */ jsxs("ul", {
				className: "mt-1 space-y-1 text-muted",
				children: [
					/* @__PURE__ */ jsx("li", { children: "Ctrl/⌘ K — command palette" }),
					/* @__PURE__ */ jsx("li", { children: "Ctrl/⌘ / — Trosmos AI" }),
					/* @__PURE__ */ jsx("li", { children: "Ctrl/⌘ ↑ — Mission Control" }),
					/* @__PURE__ */ jsx("li", { children: "Alt Tab — window switcher" }),
					/* @__PURE__ */ jsx("li", { children: "Esc — close overlay or focused window" }),
					/* @__PURE__ */ jsx("li", { children: "Ctrl/⌘ S — save in Editor" }),
					/* @__PURE__ */ jsx("li", { children: "Ctrl/⌘ F — find in Editor" }),
					/* @__PURE__ */ jsx("li", { children: "Ctrl/⌘ 1–7 — dock apps" }),
					/* @__PURE__ */ jsx("li", { children: "Ctrl/⌘ Alt ←/→ — snap focused window" }),
					/* @__PURE__ */ jsx("li", { children: "Ctrl/⌘ Alt Q — tile visible windows" }),
					/* @__PURE__ */ jsx("li", { children: "Ctrl/⌘ L — lock session" }),
					/* @__PURE__ */ jsx("li", { children: "Ctrl/⌘ Alt 1–3 — switch workspaces" }),
					/* @__PURE__ */ jsx("li", { children: "Files: drag items onto the desktop; rubber-band select icons" }),
					/* @__PURE__ */ jsx("li", { children: "Editor: tabs, find/replace, syntax overlay" }),
					/* @__PURE__ */ jsx("li", { children: "Notes: [[wiki links]], folders, backlinks, markdown export" }),
					/* @__PURE__ */ jsx("li", { children: "Tasks: kanban, recurrence, schedule onto Calendar" })
				]
			}),
			/* @__PURE__ */ jsx("h3", {
				className: "mt-4 font-medium",
				children: "Honest limits"
			}),
			/* @__PURE__ */ jsxs("ul", {
				className: "mt-1 space-y-1 text-muted",
				children: [
					/* @__PURE__ */ jsx("li", { children: "The Terminal is a Trosmos shell, not Linux." }),
					/* @__PURE__ */ jsx("li", { children: "Atlas can only embed sites that allow iframes." }),
					/* @__PURE__ */ jsx("li", { children: "Uploads are capped at 1.5 MB per file." }),
					/* @__PURE__ */ jsx("li", { children: "Jobs run while you use Trosmos, not as a always-on worker." })
				]
			})
		]
	});
}
function PhotosApp({ payload }) {
	const [src, setSrc] = useState(null);
	const [err, setErr] = useState(null);
	useEffect(() => {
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
	if (err) return /* @__PURE__ */ jsx(Empty, {
		title: "Could not open image",
		body: err
	});
	if (!src) return /* @__PURE__ */ jsx(Empty, {
		title: "Photos",
		body: "Open an image from Files."
	});
	return /* @__PURE__ */ jsx("div", {
		className: "grid h-full place-items-center bg-scrim p-4",
		children: /* @__PURE__ */ jsx("img", {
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
	const [file, setFile] = useState(null);
	const [error, setError] = useState(null);
	const path = typeof payload?.path === "string" ? payload.path : null;
	useEffect(() => {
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
	const [url, setUrl] = useState(null);
	useEffect(() => {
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
	if (!path) return /* @__PURE__ */ jsx(Empty, {
		title: "Viewer",
		body: "Open a PDF, image or document from Files."
	});
	if (error) return /* @__PURE__ */ jsx(Empty, {
		title: "Could not open this file",
		body: `${path} — ${error}`
	});
	if (!file) return /* @__PURE__ */ jsx(Empty, {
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
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-full min-h-0 flex-col",
		children: [/* @__PURE__ */ jsxs(Toolbar, { children: [
			/* @__PURE__ */ jsx("span", {
				className: "min-w-0 flex-1 truncate text-xs text-muted",
				children: file.path || path
			}),
			kind === "text" ? /* @__PURE__ */ jsx(GhostBtn, {
				onClick: openInEditor,
				children: "Open in Editor"
			}) : null,
			/* @__PURE__ */ jsx(GhostBtn, {
				onClick: download,
				children: "Download"
			})
		] }), kind === "pdf" && url ? /* @__PURE__ */ jsx("iframe", {
			title: "Document",
			src: url,
			sandbox: "",
			referrerPolicy: "no-referrer",
			className: "min-h-0 flex-1 bg-surface-1"
		}) : kind === "image" && url ? /* @__PURE__ */ jsx("div", {
			className: "grid min-h-0 flex-1 place-items-center overflow-auto bg-surface-1 p-4",
			children: /* @__PURE__ */ jsx("img", {
				src: url,
				alt: file.name || file.path || path,
				className: "max-h-full max-w-full object-contain"
			})
		}) : kind === "audio" && url ? /* @__PURE__ */ jsx("div", {
			className: "grid flex-1 place-items-center p-6",
			children: /* @__PURE__ */ jsx("audio", {
				src: url,
				controls: true,
				className: "w-full max-w-md"
			})
		}) : kind === "video" && url ? /* @__PURE__ */ jsx("div", {
			className: "grid min-h-0 flex-1 place-items-center bg-black p-2",
			children: /* @__PURE__ */ jsx("video", {
				src: url,
				controls: true,
				className: "max-h-full max-w-full"
			})
		}) : kind === "text" ? /* @__PURE__ */ jsxs("div", {
			className: "min-h-0 flex-1 overflow-auto bg-surface-1",
			children: [/* @__PURE__ */ jsx("p", {
				className: "border-b border-line px-3 py-1 text-[11px] text-faint",
				children: "Shown as source text. HTML, SVG and scripts are never executed in the Viewer."
			}), /* @__PURE__ */ jsx("pre", {
				className: "p-3 font-mono text-xs whitespace-pre-wrap",
				children: file.content
			})]
		}) : /* @__PURE__ */ jsx(Empty, {
			title: "Download to open",
			body: `${file.path || path} (${file.mimeType || "unknown type"}) cannot be previewed safely here. Download it to open with a suitable app.`
		})]
	});
}
function ArchiveApp({ payload }) {
	const [info, setInfo] = useState("Open a .zip from Files to list and extract it into Downloads.");
	const [entries, setEntries] = useState([]);
	const [path, setPath] = useState(typeof payload?.path === "string" ? payload.path : null);
	const [error, setError] = useState(null);
	const [status, setStatus] = useState(null);
	async function load(p) {
		setError(null);
		try {
			const listed = decode(await zipListFn({ data: { path: p } }));
			const entries = asArray(listed?.entries);
			setPath(p);
			setEntries(entries);
			setInfo(`${listed.name} · ${listed.size} bytes stored · ${listed.uncompressed} uncompressed · ${entries.length} entries${listed.skipped ? ` · skipped ${listed.skipped.length}` : ""}`);
		} catch (e) {
			setError(errMsg(e));
		}
	}
	useEffect(() => {
		if (typeof payload?.path === "string") load(payload.path);
	}, [payload?.path]);
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-full min-h-0 flex-col",
		children: [
			/* @__PURE__ */ jsxs(Toolbar, { children: [/* @__PURE__ */ jsx("span", {
				className: "min-w-0 flex-1 truncate text-xs text-muted",
				children: info
			}), path ? /* @__PURE__ */ jsx(GhostBtn, {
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
			error ? /* @__PURE__ */ jsx("p", {
				className: "px-3 text-sm text-danger",
				children: error
			}) : null,
			status ? /* @__PURE__ */ jsx("p", {
				className: "px-3 text-sm text-success",
				children: status
			}) : null,
			/* @__PURE__ */ jsxs("div", {
				className: "min-h-0 flex-1 overflow-auto p-3 text-sm",
				children: [!entries.length ? /* @__PURE__ */ jsx(Empty, {
					title: "Archives",
					body: "Open a .zip from Files. Listing reads the stored archive; extract runs as a job."
				}) : null, entries.map((e) => /* @__PURE__ */ jsxs("div", {
					className: "flex justify-between border-b border-line py-1",
					children: [/* @__PURE__ */ jsx("span", {
						className: "truncate",
						children: e.isDir ? `${e.path}/` : e.path
					}), /* @__PURE__ */ jsx("span", {
						className: "text-xs text-faint",
						children: e.isDir ? "folder" : `${e.size} B`
					})]
				}, e.path))]
			})
		]
	});
}
function MediaApp({ payload }) {
	const [url, setUrl] = useState(null);
	const [mime, setMime] = useState("video/mp4");
	useEffect(() => {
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
	if (!url) return /* @__PURE__ */ jsx(Empty, {
		title: "Media",
		body: "Open an audio or video file from Files."
	});
	if (mime.startsWith("audio/")) return /* @__PURE__ */ jsx("div", {
		className: "grid h-full place-items-center p-6",
		children: /* @__PURE__ */ jsx("audio", {
			src: url,
			controls: true,
			className: "w-full"
		})
	});
	return /* @__PURE__ */ jsx("div", {
		className: "grid h-full place-items-center bg-black",
		children: /* @__PURE__ */ jsx("video", {
			src: url,
			controls: true,
			className: "max-h-full max-w-full"
		})
	});
}
function BrowserApp() {
	const [url, setUrl] = useState("https://docs.x.ai");
	const [loaded, setLoaded] = useState(url);
	const [error, setError] = useState(null);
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
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-full min-h-0 flex-col",
		children: [
			/* @__PURE__ */ jsxs("form", {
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
					/* @__PURE__ */ jsx("input", {
						value: url,
						onChange: (e) => setUrl(e.target.value),
						className: "min-w-0 flex-1 rounded-lg border border-line bg-surface-1 px-2 py-1 text-sm",
						"aria-label": "Address"
					}),
					/* @__PURE__ */ jsx(GhostBtn, {
						type: "submit",
						children: "Go"
					}),
					/* @__PURE__ */ jsx("a", {
						href: loaded,
						target: "_blank",
						rel: "noreferrer noopener",
						className: "inline-flex items-center rounded-lg border border-line bg-surface-1 px-2 py-1 text-sm hover:bg-surface-2",
						"aria-label": "Open current page in a new tab",
						children: "Open externally"
					})
				]
			}),
			error ? /* @__PURE__ */ jsx("p", {
				className: "px-3 py-1 text-[11px] text-danger",
				children: error
			}) : null,
			/* @__PURE__ */ jsx("p", {
				className: "px-3 py-1 text-[11px] text-faint",
				children: "Atlas is sandboxed. Many sites block embedding; that is a browser security rule, not a Trosmos bug."
			}),
			/* @__PURE__ */ jsx("iframe", {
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
	const [q, setQ] = useState("");
	const [hits, setHits] = useState([]);
	const [hist, setHist] = useState([]);
	useEffect(() => {
		safeArray(searchHistoryFn).then((h) => setHist(h));
	}, []);
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-full flex-col p-3",
		children: [/* @__PURE__ */ jsx("input", {
			value: q,
			autoFocus: true,
			onChange: (e) => setQ(e.target.value),
			onKeyDown: async (e) => {
				if (e.key === "Enter" && q.trim()) {
					const res = await searchFn({ data: { query: q } });
					setHits(asArray(res?.results));
				}
			},
			placeholder: "Search files, notes, tasks, apps…",
			className: "rounded-xl border border-line bg-surface-1 px-3 py-2"
		}), /* @__PURE__ */ jsxs("div", {
			className: "mt-3 min-h-0 flex-1 overflow-auto space-y-1",
			children: [hits.map((h) => /* @__PURE__ */ jsxs("button", {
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
					/* @__PURE__ */ jsx("div", {
						className: "text-xs uppercase text-faint",
						children: h.kind
					}),
					/* @__PURE__ */ jsx("div", { children: h.title }),
					h.subtitle ? /* @__PURE__ */ jsx("div", {
						className: "text-xs text-muted",
						children: h.subtitle
					}) : null
				]
			}, h.kind + h.id)), !hits.length ? /* @__PURE__ */ jsxs("div", {
				className: "text-xs text-muted",
				children: ["Recent: ", hist.map((h) => h.query).join(" · ") || "none yet"]
			}) : null]
		})]
	});
}
function MonitorApp() {
	const [stats, setStats] = useState(null);
	const [jobs, setJobs] = useState([]);
	const [mem, setMem] = useState(null);
	async function refresh() {
		setStats(decode(await statsFn()));
		setJobs(await safeArray(listJobsFn, []));
		setMem(performance.memory?.usedJSHeapSize ?? null);
	}
	useEffect(() => {
		refresh();
		const t = window.setInterval(() => void refresh(), 4e3);
		return () => window.clearInterval(t);
	}, []);
	const pct = stats ? Math.min(100, Math.round(stats.used / stats.limit * 100)) : 0;
	return /* @__PURE__ */ jsxs("div", {
		className: "h-full overflow-auto p-4 space-y-4",
		children: [
			/* @__PURE__ */ jsx("h2", {
				className: "font-display text-xl",
				children: "System Monitor"
			}),
			/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsxs("div", {
					className: "mb-1 text-sm text-muted",
					children: [
						"Storage ",
						pct,
						"%"
					]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "h-2 overflow-hidden rounded-full bg-surface-2",
					children: /* @__PURE__ */ jsx("div", {
						className: "h-full bg-[var(--accent)]",
						style: { width: `${pct}%` }
					})
				}),
				/* @__PURE__ */ jsxs("p", {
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
			mem != null ? /* @__PURE__ */ jsxs("p", {
				className: "text-sm text-muted",
				children: [
					"JS heap ",
					(mem / 1048576).toFixed(1),
					" MB (browser-reported)"
				]
			}) : null,
			/* @__PURE__ */ jsxs("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ jsx(GhostBtn, {
					onClick: () => void enqueueJobFn({ data: {
						type: "inspect_folder",
						title: "Inspect Home",
						payload: { path: "/Home" }
					} }).then(refresh),
					children: "Queue inspect"
				}), /* @__PURE__ */ jsx(GhostBtn, {
					onClick: () => void refresh(),
					children: "Refresh"
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "space-y-2",
				children: jobs.map((j) => /* @__PURE__ */ jsxs("div", {
					className: "rounded-xl bg-surface-1 p-2 text-sm",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ jsx("span", { children: j.title }), /* @__PURE__ */ jsx("span", {
								className: "text-muted",
								children: j.status
							})]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "mt-1 h-1 rounded-full bg-surface-2",
							children: /* @__PURE__ */ jsx("div", {
								className: "h-full bg-emerald-400",
								style: { width: `${Math.round((j.progress || 0) * 100)}%` }
							})
						}),
						j.status === "pending" || j.status === "running" ? /* @__PURE__ */ jsx(GhostBtn, {
							onClick: () => void cancelJobFn({ data: { id: j.id } }).then(refresh),
							children: "Cancel"
						}) : null,
						j.error ? /* @__PURE__ */ jsx("p", {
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
	const [data, setData] = useState(null);
	useEffect(() => {
		activityFn().then((d) => setData(d));
	}, []);
	return /* @__PURE__ */ jsxs("div", {
		className: "h-full overflow-auto p-4 space-y-3 text-sm",
		children: [
			/* @__PURE__ */ jsx("h2", {
				className: "font-display text-xl",
				children: "Activity"
			}),
			(data?.recent)?.map((r, i) => /* @__PURE__ */ jsxs("button", {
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
			/* @__PURE__ */ jsx("h3", {
				className: "pt-2 font-medium",
				children: "Audit"
			}),
			(data?.audit)?.map((a, i) => /* @__PURE__ */ jsxs("div", {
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
	const [list, setList] = useState([]);
	async function refresh() {
		setList(await safeArray(workspacesFn, []));
	}
	useEffect(() => {
		refresh();
	}, []);
	return /* @__PURE__ */ jsxs("div", {
		className: "h-full overflow-auto p-4 space-y-3",
		children: [/* @__PURE__ */ jsx(Toolbar, { children: /* @__PURE__ */ jsx(GhostBtn, {
			onClick: async () => {
				const name = window.prompt("Workspace name", "Studio");
				if (!name) return;
				await createWorkspaceFn({ data: { name } });
				await refresh();
			},
			children: "New"
		}) }), list.map((w) => /* @__PURE__ */ jsxs("div", {
			className: "flex items-center justify-between rounded-xl bg-surface-1 p-3",
			children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
				className: "font-medium",
				children: w.name
			}), /* @__PURE__ */ jsx("div", {
				className: "text-xs text-muted",
				children: w.is_active === true || w.is_active === "t" ? "Active" : ""
			})] }), /* @__PURE__ */ jsxs("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ jsx(GhostBtn, {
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
				}), /* @__PURE__ */ jsx(GhostBtn, {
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
	const [apps, setApps] = useState([]);
	useEffect(() => {
		safeArray(listAppsFn).then((rows) => setApps(decode(rows, [])));
	}, []);
	return /* @__PURE__ */ jsx("div", {
		className: "h-full overflow-auto p-4 grid grid-cols-1 gap-3 sm:grid-cols-2",
		children: apps.map((a) => /* @__PURE__ */ jsxs("article", {
			className: "rounded-2xl border border-line bg-surface-1 p-3",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ jsx(AppGlyph, {
						id: a.id,
						icon: a.icon,
						size: 16
					}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
						className: "font-medium",
						children: a.name
					}), /* @__PURE__ */ jsxs("div", {
						className: "text-xs text-muted",
						children: [
							a.category,
							" · ",
							a.offline
						]
					})] })]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted",
					children: a.description
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-2 flex gap-2",
					children: [/* @__PURE__ */ jsx(GhostBtn, {
						onClick: () => useOs.getState().openApp(a.id),
						children: "Open"
					}), /* @__PURE__ */ jsx(GhostBtn, {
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
	const [path, setPath] = useState("/Home");
	const [out, setOut] = useState("");
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-full flex-col p-3",
		children: [
			/* @__PURE__ */ jsxs(Toolbar, { children: [/* @__PURE__ */ jsx("input", {
				value: path,
				onChange: (e) => setPath(e.target.value),
				className: "min-w-0 flex-1 rounded-lg border border-line bg-surface-1 px-2 py-1 text-sm"
			}), /* @__PURE__ */ jsx(GhostBtn, {
				onClick: async () => {
					const items = await listDirFn({ data: { path } });
					setOut(JSON.stringify(items, null, 2));
				},
				children: "List"
			})] }),
			/* @__PURE__ */ jsx("pre", {
				className: "min-h-0 flex-1 overflow-auto p-2 text-xs text-muted",
				children: out || "Inspect a directory JSON payload."
			}),
			/* @__PURE__ */ jsx("p", {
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
