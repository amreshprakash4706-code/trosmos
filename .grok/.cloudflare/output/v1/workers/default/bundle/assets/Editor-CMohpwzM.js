import { a as __toESM } from "./rolldown-runtime-8HltpAfk.js";
import { t as require_react } from "./react-B5eH_tO4.js";
import { Jt as writeFileFn, M as decode, T as createFileFn, et as listDirFn, yt as readFileFn } from "./api-BX-zDPjQ.js";
import { i as errMsg, n as GhostBtn, r as Toolbar, t as Empty } from "./ui-DfrYH4Ob.js";
import { t as require_jsx_runtime } from "./jsx-runtime-bU5jbIfY.js";
// src/lib/trosmos/highlight.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function langFromName(name) {
	const ext = name.slice(name.lastIndexOf(".") + 1).toLowerCase();
	if (ext === "md" || ext === "markdown") return "markdown";
	if (ext === "ts" || ext === "tsx") return "typescript";
	if (ext === "js" || ext === "jsx" || ext === "mjs") return "javascript";
	if (ext === "json") return "json";
	if (ext === "css") return "css";
	return "plain";
}
function escapeHtml(s) {
	return s.replace(/[&<>"']/g, (ch) => {
		switch (ch) {
			case "&": return "&amp;";
			case "<": return "&lt;";
			case ">": return "&gt;";
			case "\"": return "&quot;";
			default: return "&#39;";
		}
	});
}
function span(cls, text) {
	return `<span class="${cls}">${escapeHtml(text)}</span>`;
}
function tokenizeCode(src, keywords) {
	const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|[A-Za-z_$][\w$]*|[^\s])/g;
	let out = "";
	let m;
	while (m = re.exec(src)) {
		const t = m[0];
		if (t.startsWith("//") || t.startsWith("/*")) out += span("tok-cmt", t);
		else if (t[0] === "\"" || t[0] === "'" || t[0] === "`") out += span("tok-str", t);
		else if (/^\d/.test(t)) out += span("tok-num", t);
		else if (keywords.has(t)) out += span("tok-kw", t);
		else out += escapeHtml(t);
	}
	return out;
}
var JS_KW = new Set("break case catch class const continue debugger default delete do else export extends false finally for function if import in instanceof let new null return static super switch this throw true try typeof var void while with yield async await of from as".split(" "));
var TS_KW = /* @__PURE__ */ new Set([
	...JS_KW,
	"interface",
	"type",
	"enum",
	"implements",
	"private",
	"public",
	"protected",
	"readonly",
	"namespace",
	"abstract",
	"declare",
	"satisfies",
	"keyof",
	"infer"
]);
function highlightJson(src) {
	const re = /"(?:\\.|[^"\\])*"|true|false|null|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;
	let last = 0;
	let out = "";
	let m;
	while (m = re.exec(src)) {
		out += escapeHtml(src.slice(last, m.index));
		const t = m[0];
		if (t[0] === "\"") out += span("tok-str", t);
		else if (t === "true" || t === "false" || t === "null") out += span("tok-kw", t);
		else out += span("tok-num", t);
		last = m.index + t.length;
	}
	return out + escapeHtml(src.slice(last));
}
function highlightCss(src) {
	return src.replace(/(\/\*[\s\S]*?\*\/)|("[^"]*"|'[^']*')|(:[a-z-]+)|([.#]?[a-zA-Z_][\w-]*)|(\d+(?:\.\d+)?(?:px|em|rem|%|vh|vw)?)/g, (all, cmt, str, pseudo, ident, num) => {
		if (cmt) return span("tok-cmt", cmt);
		if (str) return span("tok-str", str);
		if (pseudo) return span("tok-kw", pseudo);
		if (num) return span("tok-num", num);
		if (ident) return span("tok-ident", ident);
		return escapeHtml(all);
	});
}
function highlightMarkdown(src) {
	return src.split("\n").map((line) => {
		if (/^#{1,6}\s/.test(line)) return span("tok-kw", line);
		if (/^>\s/.test(line)) return span("tok-cmt", line);
		if (/^```/.test(line)) return span("tok-kw", line);
		if (/^[-*]\s/.test(line) || /^\d+\.\s/.test(line)) return span("tok-num", line.slice(0, 2)) + escapeHtml(line.slice(2));
		let html = escapeHtml(line);
		html = html.replace(/`([^`]+)`/g, "<span class=\"tok-str\">`$1`</span>");
		html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
		html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "<span class=\"tok-ident\">[$1]($2)</span>");
		return html;
	}).join("\n");
}
function highlight(src, lang) {
	if (lang === "json") return highlightJson(src);
	if (lang === "css") return highlightCss(src);
	if (lang === "markdown") return highlightMarkdown(src);
	if (lang === "javascript") return tokenizeCode(src, JS_KW);
	if (lang === "typescript") return tokenizeCode(src, TS_KW);
	return escapeHtml(src);
}
function findMatches(hay, needle, opts = {}) {
	if (!needle) return [];
	const flags = opts.caseSensitive ? "g" : "gi";
	const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	const pattern = opts.wholeWord ? `\\b${escaped}\\b` : escaped;
	const re = new RegExp(pattern, flags);
	const idx = [];
	let m;
	while (m = re.exec(hay)) {
		idx.push(m.index);
		if (m[0].length === 0) re.lastIndex += 1;
	}
	return idx;
}
function replaceMatches(hay, needle, replacement, opts = {}) {
	const idxs = findMatches(hay, needle, opts);
	if (!idxs.length) return {
		next: hay,
		count: 0
	};
	if (!opts.all) {
		const i = idxs[0];
		return {
			next: hay.slice(0, i) + replacement + hay.slice(i + needle.length),
			count: 1
		};
	}
	const flags = opts.caseSensitive ? "g" : "gi";
	const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	const pattern = opts.wholeWord ? `\\b${escaped}\\b` : escaped;
	return {
		next: hay.replace(new RegExp(pattern, flags), replacement),
		count: idxs.length
	};
}
// src/apps/Editor.tsx
var import_jsx_runtime = require_jsx_runtime();
function EditorApp({ payload }) {
	const [tabs, setTabs] = (0, import_react.useState)([]);
	const [active, setActive] = (0, import_react.useState)(null);
	const [wrap, setWrap] = (0, import_react.useState)(true);
	const [find, setFind] = (0, import_react.useState)("");
	const [repl, setRepl] = (0, import_react.useState)("");
	const [findIdx, setFindIdx] = (0, import_react.useState)(0);
	const [error, setError] = (0, import_react.useState)(null);
	const [status, setStatus] = (0, import_react.useState)("Ready");
	const [picker, setPicker] = (0, import_react.useState)(null);
	const area = (0, import_react.useRef)(null);
	const overlay = (0, import_react.useRef)(null);
	const saveTimer = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (typeof payload?.path === "string") openPath(payload.path);
	}, [payload?.path]);
	async function openPath(path) {
		try {
			const file = decode(await readFileFn({ data: { path } }));
			if (file.encoding === "base64") {
				setError("This looks like a binary file. Open it in Photos, Viewer, or Media instead.");
				return;
			}
			const tab = {
				path: file.path,
				name: file.name,
				content: file.content,
				original: file.content,
				dirty: false
			};
			setTabs((t) => [...t.filter((x) => x.path !== tab.path), tab]);
			setActive(file.path);
			setError(null);
		} catch (e) {
			setError(errMsg(e));
		}
	}
	const tab = tabs.find((t) => t.path === active) || null;
	const lang = tab ? langFromName(tab.name) : "plain";
	const lines = (0, import_react.useMemo)(() => tab ? tab.content.split("\n").length : 1, [tab]);
	const matches = (0, import_react.useMemo)(() => tab && find ? findMatches(tab.content, find) : [], [tab, find]);
	function update(content) {
		if (!tab) return;
		setTabs((all) => all.map((t) => t.path === tab.path ? {
			...t,
			content,
			dirty: content !== t.original
		} : t));
		if (saveTimer.current) window.clearTimeout(saveTimer.current);
		saveTimer.current = window.setTimeout(() => {
			save(tab.path, content);
		}, 1200);
	}
	async function save(path, content) {
		const t = tabs.find((x) => x.path === (path || active));
		const body = content ?? t?.content;
		if (!t || body == null) return;
		try {
			await writeFileFn({ data: {
				path: t.path,
				content: body
			} });
			setTabs((all) => all.map((x) => x.path === t.path ? {
				...x,
				original: body,
				dirty: false
			} : x));
			setStatus(`Saved ${t.name} · ${(/* @__PURE__ */ new Date()).toLocaleTimeString()}`);
		} catch (e) {
			setError(errMsg(e));
		}
	}
	async function newUntitled() {
		const name = window.prompt("File name", "untitled.md");
		if (!name) return;
		try {
			await openPath(decode(await createFileFn({ data: {
				parent: "/Home/Documents",
				name,
				content: ""
			} })).path);
		} catch (e) {
			setError(errMsg(e));
		}
	}
	function gotoMatch(dir) {
		if (!matches.length || !area.current) return;
		const next = (findIdx + dir + matches.length) % matches.length;
		setFindIdx(next);
		const i = matches[next];
		area.current.focus();
		area.current.setSelectionRange(i, i + find.length);
	}
	function replaceOne() {
		if (!tab || !find) return;
		const out = replaceMatches(tab.content, find, repl, { all: false });
		update(out.next);
		setStatus(`Replaced ${out.count}`);
	}
	function replaceAll() {
		if (!tab || !find) return;
		const out = replaceMatches(tab.content, find, repl, { all: true });
		update(out.next);
		setStatus(`Replaced ${out.count}`);
	}
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
				e.preventDefault();
				save();
			}
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "f") {
				e.preventDefault();
				document.getElementById("editor-find")?.focus();
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0 flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Toolbar, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: () => void newUntitled(),
					children: "New"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: async () => {
						const list = decode(await listDirFn({ data: { path: "/Home/Documents" } }), []);
						setPicker(list.filter((n) => !n.isDir).map((n) => ({
							path: n.path,
							name: n.name
						})));
					},
					children: "Open Documents"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: () => void save(),
					disabled: !tab?.dirty,
					children: "Save"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: () => setWrap((w) => !w),
					children: wrap ? "Unwrap" : "Wrap"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "editor-find",
					value: find,
					onChange: (e) => {
						setFind(e.target.value);
						setFindIdx(0);
					},
					placeholder: "Find",
					className: "w-24 rounded-lg border border-line bg-surface-1 px-2 py-1 text-sm"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GhostBtn, {
					onClick: () => gotoMatch(1),
					children: ["Next ", matches.length ? `${findIdx + 1}/${matches.length}` : ""]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: () => gotoMatch(-1),
					children: "Prev"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: repl,
					onChange: (e) => setRepl(e.target.value),
					placeholder: "Replace",
					className: "w-24 rounded-lg border border-line bg-surface-1 px-2 py-1 text-sm"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: replaceOne,
					children: "Replace"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: replaceAll,
					children: "Replace all"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "ml-auto text-xs text-faint",
					children: [
						lang,
						" · ",
						lines,
						" lines · ",
						status
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-1 overflow-x-auto border-b border-line px-2",
				children: tabs.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `flex items-center rounded-t-lg ${t.path === active ? "bg-surface-2" : "text-muted"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setActive(t.path),
						className: "px-3 py-1.5 text-sm",
						children: [t.name, t.dirty ? " •" : ""]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": `Close ${t.name}`,
						className: "pr-2 text-faint",
						onClick: () => {
							setTabs((all) => all.filter((x) => x.path !== t.path));
							if (active === t.path) setActive(tabs.find((x) => x.path !== t.path)?.path || null);
						},
						children: "×"
					})]
				}, t.path))
			}),
			picker ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-b border-line p-2 text-sm",
				children: [picker.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mr-2 rounded-lg bg-surface-1 px-2 py-1",
					onClick: () => {
						openPath(p.path);
						setPicker(null);
					},
					children: p.name
				}, p.path)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: () => setPicker(null),
					children: "Close"
				})]
			}) : null,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 py-1 text-sm text-danger",
				children: error
			}) : null,
			!tab ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
				title: "No file open",
				body: "Open a file from Files, or create a new one in Documents.",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: () => void newUntitled(),
					children: "New file"
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-0 flex-1 font-mono text-[13px] leading-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "select-none border-r border-line bg-scrim px-2 py-3 text-right text-faint",
					children: Array.from({ length: lines }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: i + 1 }, i))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative min-h-0 min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						ref: overlay,
						"aria-hidden": true,
						className: `editor-overlay pointer-events-none absolute inset-0 overflow-auto p-3 text-[13px] leading-5 ${wrap ? "wrap" : ""}`,
						dangerouslySetInnerHTML: { __html: highlight(tab.content, lang) + "\n" }
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						ref: area,
						value: tab.content,
						onChange: (e) => update(e.target.value),
						onScroll: (e) => {
							if (!overlay.current) return;
							overlay.current.scrollTop = e.currentTarget.scrollTop;
							overlay.current.scrollLeft = e.currentTarget.scrollLeft;
						},
						spellCheck: false,
						wrap: wrap ? "soft" : "off",
						className: `absolute inset-0 h-full min-h-0 w-full resize-none overflow-auto bg-transparent p-3 text-transparent caret-white outline-none ${wrap ? "" : "whitespace-pre"}`,
						"aria-label": `Editor ${tab.name}`
					})]
				})]
			})
		]
	});
}
export { EditorApp };

//# sourceMappingURL=Editor-CMohpwzM.js.map