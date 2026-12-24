import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { N as decode, t as HomeGate, wt as resolveShareFn } from "./HomeGate-CinQuiI8.js";
import { n as Wallpaper, r as TrosmosMark } from "./LockScreen-ByhDl-1v.js";
import { n as safeBlobMime, t as classifyViewer } from "./viewer-CAbuHVtG.js";
import { i as errMsg, n as GhostBtn, t as Empty } from "./ui-EtgxDPp0.js";
import { n as Route } from "./router-C8DSG4Gh.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/routes/share/$token.tsx?tsr-split=component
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
	const [out, setOut] = useState(null);
	const [url, setUrl] = useState(null);
	const [error, setError] = useState(null);
	useEffect(() => {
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
	useEffect(() => {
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
	return /* @__PURE__ */ jsx(HomeGate, { children: /* @__PURE__ */ jsxs("main", {
		className: "relative min-h-screen px-4 py-10 sm:px-6",
		children: [/* @__PURE__ */ jsx(Wallpaper, {
			id: "aurora",
			dim: .25
		}), /* @__PURE__ */ jsxs("div", {
			className: "glass-strong relative z-10 mx-auto w-full max-w-2xl rounded-3xl p-6 sm:p-8",
			children: [/* @__PURE__ */ jsxs("header", {
				className: "mb-5 flex items-center gap-3",
				children: [/* @__PURE__ */ jsx("span", {
					className: "grid size-10 place-items-center rounded-xl border border-line bg-surface-1",
					children: /* @__PURE__ */ jsx(TrosmosMark, { size: 20 })
				}), /* @__PURE__ */ jsxs("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ jsx("h1", {
						className: "truncate font-display text-xl",
						children: "Shared in Trosmos"
					}), /* @__PURE__ */ jsxs("p", {
						className: "text-sm text-muted",
						children: [out ? out.node.path : "Resolving share…", out?.readOnly ? " · read-only" : ""]
					})]
				})]
			}), error ? /* @__PURE__ */ jsx(Empty, {
				title: "This share cannot be opened",
				body: error,
				action: /* @__PURE__ */ jsx(Link, {
					to: "/",
					className: "text-sm underline underline-offset-4",
					children: "Back to your desktop"
				})
			}) : !out ? /* @__PURE__ */ jsx(Empty, { title: "Loading share…" }) : out.node.isDir ? /* @__PURE__ */ jsxs("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ jsxs("ul", {
					className: "divide-y divide-line",
					children: [out.items.map((n) => /* @__PURE__ */ jsxs("li", {
						className: "flex items-center justify-between py-2 text-sm",
						children: [/* @__PURE__ */ jsx("span", {
							className: "truncate",
							children: n.isDir ? `${n.name}/` : n.name
						}), /* @__PURE__ */ jsx("span", {
							className: "text-xs text-faint",
							children: n.isDir ? "Folder" : `${n.size} B`
						})]
					}, n.id)), !out.items.length ? /* @__PURE__ */ jsx("li", {
						className: "py-2 text-sm text-muted",
						children: "This folder is empty."
					}) : null]
				}), /* @__PURE__ */ jsx(GhostBtn, {
					onClick: openInTrosmos,
					children: "Open folder in Trosmos"
				})]
			}) : file ? /* @__PURE__ */ jsxs("div", {
				className: "space-y-3",
				children: [kind === "pdf" && url ? /* @__PURE__ */ jsx("iframe", {
					title: "Shared document",
					src: url,
					sandbox: "",
					referrerPolicy: "no-referrer",
					className: "h-[60vh] w-full rounded-xl bg-surface-1"
				}) : kind === "image" && url ? /* @__PURE__ */ jsx("img", {
					src: url,
					alt: file.name || file.path,
					className: "max-h-[60vh] w-full rounded-xl object-contain"
				}) : kind === "audio" && url ? /* @__PURE__ */ jsx("audio", {
					src: url,
					controls: true,
					className: "w-full"
				}) : kind === "video" && url ? /* @__PURE__ */ jsx("video", {
					src: url,
					controls: true,
					className: "max-h-[60vh] w-full rounded-xl bg-black"
				}) : kind === "text" ? /* @__PURE__ */ jsx("div", {
					className: "max-h-[60vh] overflow-auto rounded-xl bg-surface-1",
					children: /* @__PURE__ */ jsx("pre", {
						className: "p-3 font-mono text-xs whitespace-pre-wrap",
						children: file.content
					})
				}) : /* @__PURE__ */ jsxs("p", {
					className: "text-sm text-muted",
					children: [
						"This file type (",
						file.mimeType || "unknown",
						") has no safe preview. Open it in Trosmos to download or edit it."
					]
				}), /* @__PURE__ */ jsx(GhostBtn, {
					onClick: openInTrosmos,
					children: "Open in Trosmos"
				})]
			}) : null]
		})]
	}) });
}
export { SharePage as component };
