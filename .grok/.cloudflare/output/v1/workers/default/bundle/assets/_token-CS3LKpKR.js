import { a as __toESM } from "./rolldown-runtime-8HltpAfk.js";
import { i as Link } from "./lazyRouteComponent-C2uNwoII.js";
import { n as useNavigate } from "./useNavigate-DoqyaFP3.js";
import { t as require_react } from "./react-B5eH_tO4.js";
import { t as HomeGate } from "./HomeGate-CbijwhSI.js";
import { n as Wallpaper, r as TrosmosMark } from "./LockScreen-Dh6cxPws.js";
import { Ct as resolveShareFn, M as decode } from "./api-BX-zDPjQ.js";
import { n as safeBlobMime, t as classifyViewer } from "./viewer-DH88Xf4n.js";
import { i as errMsg, n as GhostBtn, t as Empty } from "./ui-DfrYH4Ob.js";
import { t as Route } from "./_token-BHuUzcS-.js";
import { t as require_jsx_runtime } from "./jsx-runtime-bU5jbIfY.js";
// src/routes/share/$token.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function b64ToBlob(b64, mime) {
	const bin = atob(b64);
	const bytes = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
	return new Blob([bytes], { type: mime });
}
/**
* Landing page for a Files share link (`/share/<token>`).
* Resolving a share requires sign-in (the token alone never exposes data
* to anonymous visitors); signed-out visitors get the normal sign-in
* screen here and the share resolves in place once they are in.
* File bodies render through the same safe classification as the Viewer —
* shared HTML/SVG is shown as source, never executed.
*/
function SharePage() {
	const { token } = Route.useParams();
	const navigate = useNavigate();
	const [out, setOut] = (0, import_react.useState)(null);
	const [url, setUrl] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let alive = true;
		setError(null);
		resolveShareFn({ data: { token } }).then((raw) => {
			if (alive) setOut(decode(raw));
		}).catch((e) => {
			if (alive) setError(errMsg(e));
		});
		return () => {
			alive = false;
		};
	}, [token]);
	const file = out?.file ?? null;
	const kind = file ? classifyViewer(file.mimeType, file.path || out?.node.path || "") : "download";
	(0, import_react.useEffect)(() => {
		if (!file || kind === "text") {
			setUrl(null);
			return;
		}
		const type = safeBlobMime(file.mimeType, file.path || "", kind);
		const blob = file.encoding === "base64" ? b64ToBlob(file.content, type) : new Blob([file.content], { type });
		const objectUrl = URL.createObjectURL(blob);
		setUrl(objectUrl);
		return () => URL.revokeObjectURL(objectUrl);
	}, [file, kind]);
	function openInTrosmos() {
		if (!out) return;
		const appId = out.node.isDir ? "files" : "editor";
		navigate({
			to: "/app/$appId",
			params: { appId },
			search: { path: out.node.path }
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeGate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative min-h-screen px-4 py-10 sm:px-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallpaper, {
			id: "aurora",
			dim: .25
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-strong relative z-10 mx-auto w-full max-w-2xl rounded-3xl p-6 sm:p-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-5 flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-10 place-items-center rounded-xl border border-line bg-surface-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrosmosMark, { size: 20 })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "truncate font-display text-xl",
						children: "Shared in Trosmos"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [out ? out.node.path : "Resolving share…", out?.readOnly ? " · read-only" : ""]
					})]
				})]
			}), error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
				title: "This share cannot be opened",
				body: error,
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "text-sm underline underline-offset-4",
					children: "Back to your desktop"
				})
			}) : !out ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { title: "Loading share…" }) : out.node.isDir ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "divide-y divide-line",
					children: [out.items.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between py-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: n.isDir ? `${n.name}/` : n.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-faint",
							children: n.isDir ? "Folder" : `${n.size} B`
						})]
					}, n.id)), !out.items.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "py-2 text-sm text-muted",
						children: "This folder is empty."
					}) : null]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: openInTrosmos,
					children: "Open folder in Trosmos"
				})]
			}) : file ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [kind === "pdf" && url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
					title: "Shared document",
					src: url,
					sandbox: "",
					referrerPolicy: "no-referrer",
					className: "h-[60vh] w-full rounded-xl bg-surface-1"
				}) : kind === "image" && url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: url,
					alt: file.name || file.path,
					className: "max-h-[60vh] w-full rounded-xl object-contain"
				}) : kind === "audio" && url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
					src: url,
					controls: true,
					className: "w-full"
				}) : kind === "video" && url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
					src: url,
					controls: true,
					className: "max-h-[60vh] w-full rounded-xl bg-black"
				}) : kind === "text" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-h-[60vh] overflow-auto rounded-xl bg-surface-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "p-3 font-mono text-xs whitespace-pre-wrap",
						children: file.content
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"This file type (",
						file.mimeType || "unknown",
						") has no safe preview. Open it in Trosmos to download or edit it."
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: openInTrosmos,
					children: "Open in Trosmos"
				})]
			}) : null]
		})]
	}) });
}
export { SharePage as component };

//# sourceMappingURL=_token-CS3LKpKR.js.map