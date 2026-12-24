import { h as isTextMime, s as extOf } from "./core-Bo3BzTQ8.js";
// src/lib/trosmos/viewer.ts
/**
* Safe document classification for the Viewer (masterpiece prompt A1 / W2.1).
*
* A stored file is untrusted content: its name and MIME type are both
* attacker-controlled (a share recipient opens the owner's file, and vice
* versa). Blob URLs inherit the creator's origin, so an HTML or SVG file
* loaded unsandboxed in an iframe would run script with full same-origin
* power over the signed-in session. The Viewer therefore never renders
* executable kinds as documents:
*
* - HTML/SVG/JS/XML by extension *or* MIME are shown as inert source text.
* - PDFs get a forced `application/pdf` blob type inside a fully sandboxed
*   iframe (no `allow-scripts`, no `allow-same-origin`).
* - Raster images render via `<img>` (SVG script is inert there — and SVG
*   never reaches `<img>` anyway because it classifies as source).
* - Audio/video render via media elements; everything else is download-only.
*/
var SOURCE_EXT = /* @__PURE__ */ new Set([
	"html",
	"htm",
	"shtml",
	"xhtml",
	"svg",
	"js",
	"mjs",
	"xml",
	"xsl"
]);
var SOURCE_MIME = /* @__PURE__ */ new Set([
	"text/html",
	"application/xhtml+xml",
	"image/svg+xml",
	"text/javascript",
	"application/javascript",
	"text/ecmascript",
	"application/xml",
	"text/xml"
]);
var IMAGE_EXT = /* @__PURE__ */ new Set([
	"png",
	"jpg",
	"jpeg",
	"gif",
	"webp",
	"ico",
	"bmp",
	"avif"
]);
var IMAGE_MIME = /* @__PURE__ */ new Set([
	"image/png",
	"image/jpeg",
	"image/gif",
	"image/webp",
	"image/x-icon",
	"image/vnd.microsoft.icon",
	"image/bmp",
	"image/avif"
]);
/** Classify an untrusted file for safe rendering. Extension wins for dangerous kinds. */
function classifyViewer(mime, name) {
	const m = ((mime || "").toLowerCase().split(";")[0] || "").trim();
	const ext = extOf(name || "");
	if (SOURCE_EXT.has(ext) || SOURCE_MIME.has(m)) return "text";
	if (ext === "pdf" || m === "application/pdf") return "pdf";
	if (IMAGE_EXT.has(ext) || IMAGE_MIME.has(m)) return "image";
	if (m.startsWith("audio/")) return "audio";
	if (m.startsWith("video/")) return "video";
	if (isTextMime(m || null, name)) return "text";
	return "download";
}
/** MIME actually used for the blob URL. Never echoes a dangerous client MIME. */
function safeBlobMime(mime, name, kind) {
	const m = ((mime || "").toLowerCase().split(";")[0] || "").trim();
	switch (kind) {
		case "pdf": return "application/pdf";
		case "image": return IMAGE_MIME.has(m) ? m : "image/png";
		case "audio": return m.startsWith("audio/") ? m : "audio/mpeg";
		case "video": return m.startsWith("video/") ? m : "video/mp4";
		case "text": return "text/plain; charset=utf-8";
		default: return "application/octet-stream";
	}
}
export { safeBlobMime as n, classifyViewer as t };

//# sourceMappingURL=viewer-DH88Xf4n.js.map