// src/lib/trosmos/wiki.ts
/** Wiki-style [[Note Title]] links and backlinks. */
var LINK_RE = /\[\[([^[\]]{1,160})\]\]/g;
function extractWikiLinks(content) {
	if (!content) return [];
	const out = [];
	const seen = /* @__PURE__ */ new Set();
	const re = new RegExp(LINK_RE.source, "g");
	let m;
	while (m = re.exec(content)) {
		const title = m[1].trim();
		const key = title.toLowerCase();
		if (!title || seen.has(key)) continue;
		seen.add(key);
		out.push(title);
	}
	return out;
}
function resolveWikiLink(notes, title) {
	const key = title.trim().toLowerCase();
	return notes.find((n) => n.title.trim().toLowerCase() === key);
}
export { resolveWikiLink as n, extractWikiLinks as t };

//# sourceMappingURL=wiki-CPsIEIEn.js.map