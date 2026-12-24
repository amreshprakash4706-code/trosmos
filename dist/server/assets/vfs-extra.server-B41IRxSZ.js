import { randomBytes } from "node:crypto";
import { r as getSql } from "./db-ixN_p2mH.js";
import { M as fail } from "./schemas-CsL6X48p.js";
import { E as uniqueCandidate, S as safeName, T as uid, f as isDescendantPath, g as joinPath, h as isTextMime, m as isSystemPath, o as basename, p as isImageMime, v as normalizePath, y as parentPath } from "./core-HvINOM8n.js";
import { strFromU8, strToU8, unzipSync, zipSync } from "fflate";
import { copyNode, createFile, getNodeByPath, getTree, listDirectory, mkdirp, moveNode, permanentlyDelete, readFile, renameNode, restoreNode, trashNode, writeFile } from "./vfs.server-2qFAqGev.js";
// src/lib/trosmos/conflict.ts
function pickConflictName(name, taken, action) {
	if (!taken.has(name)) return name;
	if (action === "skip") return null;
	if (action === "overwrite") return name;
	return uniqueCandidate(name, taken);
}
function emptyBulk() {
	return {
		ok: true,
		succeeded: [],
		failed: [],
		skipped: []
	};
}
function finishBulk(r) {
	r.ok = r.failed.length === 0;
	return r;
}
function encodeZip(entries) {
	const tree = {};
	for (const e of entries) {
		const p = e.path.replace(/^\/+/, "");
		if (!p) continue;
		if (e.isDir) {
			tree[p.endsWith("/") ? p : p + "/"] = /* @__PURE__ */ new Uint8Array(0);
			continue;
		}
		tree[p] = typeof e.data === "string" ? strToU8(e.data) : e.data;
	}
	return zipSync(tree, { level: 6 });
}
function decodeZip(bytes, destRoot = "/Home/Downloads") {
	let unzipped;
	try {
		unzipped = unzipSync(bytes);
	} catch (err) {
		throw new Error(err instanceof Error ? err.message : "Invalid ZIP archive", { cause: err });
	}
	const entries = [];
	const skipped = [];
	let uncompressed = 0;
	const names = Object.keys(unzipped);
	if (names.length > 200) throw new Error(`Archive has too many entries (${names.length}; max 200)`);
	const dest = normalizePath(destRoot);
	for (const name of names) {
		const data = unzipped[name];
		const isDir = name.endsWith("/") || data.length === 0 && name.endsWith("/");
		const cleaned = name.replace(/\\/g, "/").replace(/^\/+/, "");
		if (!cleaned || cleaned.includes("\0")) {
			skipped.push({
				path: name,
				reason: "invalid name"
			});
			continue;
		}
		const parts = cleaned.split("/").filter((p) => p && p !== "." && p !== "..");
		if (parts.length !== cleaned.split("/").filter(Boolean).length) {
			skipped.push({
				path: name,
				reason: "path traversal"
			});
			continue;
		}
		const safe = parts.map(safeName).join("/");
		const full = joinPath(dest, safe);
		if (!isDescendantPath(dest, full) && full !== dest) {
			skipped.push({
				path: name,
				reason: "path traversal"
			});
			continue;
		}
		if (!isDir && data.length > 15e5) {
			skipped.push({
				path: name,
				reason: "entry too large"
			});
			continue;
		}
		uncompressed += data.length;
		if (uncompressed > 2e7) throw new Error("Archive uncompressed size exceeds safety limit");
		entries.push({
			path: full,
			content: data,
			isDir: Boolean(isDir || name.endsWith("/"))
		});
	}
	return {
		entries,
		skipped,
		uncompressed
	};
}
function bytesToBase64(bytes) {
	if (typeof Buffer !== "undefined") return Buffer.from(bytes).toString("base64");
	let bin = "";
	for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
	return btoa(bin);
}
function base64ToBytes(b64) {
	const clean = b64.replace(/\s/g, "");
	if (typeof Buffer !== "undefined") return new Uint8Array(Buffer.from(clean, "base64"));
	const bin = atob(clean);
	const out = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
	return out;
}
function utf8FromBytes(bytes) {
	return strFromU8(bytes);
}
// src/lib/trosmos/vfs-extra.server.ts
async function takenNames(userId, dest) {
	const items = await listDirectory(userId, dest);
	return new Set(items.map((n) => n.name));
}
async function applyConflict(userId, dest, name, action) {
	const taken = await takenNames(userId, dest);
	const next = pickConflictName(name, taken, action);
	if (next == null) return {
		name: null,
		overwrite: false
	};
	return {
		name: next,
		overwrite: action === "overwrite" && taken.has(name)
	};
}
async function bulkTrash(userId, paths) {
	const r = emptyBulk();
	for (const path of paths) try {
		await trashNode(userId, path);
		r.succeeded.push({ path: normalizePath(path) });
	} catch (err) {
		r.failed.push({
			path,
			error: err instanceof Error ? err.message : "Failed"
		});
	}
	return finishBulk(r);
}
async function bulkRestore(userId, paths) {
	const r = emptyBulk();
	for (const path of paths) try {
		r.succeeded.push(await restoreNode(userId, path));
	} catch (err) {
		r.failed.push({
			path,
			error: err instanceof Error ? err.message : "Failed"
		});
	}
	return finishBulk(r);
}
async function bulkDelete(userId, paths) {
	const r = emptyBulk();
	for (const path of paths) try {
		await permanentlyDelete(userId, path);
		r.succeeded.push({ path: normalizePath(path) });
	} catch (err) {
		r.failed.push({
			path,
			error: err instanceof Error ? err.message : "Failed"
		});
	}
	return finishBulk(r);
}
async function bulkMove(userId, paths, destination, onConflict = "rename") {
	const r = emptyBulk();
	const dest = normalizePath(destination);
	for (const path of paths) {
		const p = normalizePath(path);
		try {
			if (isSystemPath(p)) {
				r.failed.push({
					path: p,
					error: "Cannot move system folders"
				});
				continue;
			}
			const node = await getNodeByPath(userId, p);
			if (!node) {
				r.failed.push({
					path: p,
					error: "Not found"
				});
				continue;
			}
			const { name, overwrite } = await applyConflict(userId, dest, node.name, onConflict);
			if (!name) {
				r.skipped.push(p);
				continue;
			}
			if (overwrite) {
				const existing = joinPath(dest, name);
				if (existing !== p) await permanentlyDelete(userId, existing);
			}
			let moved = await moveNode(userId, p, dest);
			if (moved.name !== name) moved = await renameNode(userId, moved.path, name);
			r.succeeded.push(moved);
		} catch (err) {
			r.failed.push({
				path: p,
				error: err instanceof Error ? err.message : "Failed"
			});
		}
	}
	return finishBulk(r);
}
async function bulkCopy(userId, paths, destination, onConflict = "rename") {
	const r = emptyBulk();
	const dest = normalizePath(destination);
	for (const path of paths) {
		const p = normalizePath(path);
		try {
			const node = await getNodeByPath(userId, p);
			if (!node) {
				r.failed.push({
					path: p,
					error: "Not found"
				});
				continue;
			}
			const { name, overwrite } = await applyConflict(userId, dest, node.name, onConflict);
			if (!name) {
				r.skipped.push(p);
				continue;
			}
			if (overwrite) {
				const existing = joinPath(dest, name);
				if (existing !== p) await permanentlyDelete(userId, existing);
			}
			r.succeeded.push(await copyNode(userId, p, dest, name));
		} catch (err) {
			r.failed.push({
				path: p,
				error: err instanceof Error ? err.message : "Failed"
			});
		}
	}
	return finishBulk(r);
}
function rowToShare(row) {
	return {
		id: row.id,
		token: row.token,
		path: row.path,
		title: row.title,
		expiresAt: row.expires_at ? String(row.expires_at) : null,
		revokedAt: row.revoked_at ? String(row.revoked_at) : null,
		accessCount: Number(row.access_count) || 0,
		createdAt: String(row.created_at)
	};
}
async function createShare(userId, path, opts = {}) {
	const p = normalizePath(path);
	const node = await getNodeByPath(userId, p);
	if (!node) fail(404, "Path not found");
	const sql = await getSql();
	const id = uid("shr");
	const token = randomBytes(18).toString("base64url");
	await sql.query(`insert into share_grants (id, user_id, token, path, title, expires_at, created_at)
     values ($1,$2,$3,$4,$5,$6,now())`, [
		id,
		userId,
		token,
		p,
		opts.title || node.name,
		opts.expiresAt || null
	]);
	return rowToShare((await sql.query(`select id, token, path, title, expires_at, revoked_at, access_count, created_at
       from share_grants where id = $1 and user_id = $2`, [id, userId]))[0]);
}
async function listShares(userId) {
	return (await (await getSql()).query(`select id, token, path, title, expires_at, revoked_at, access_count, created_at
       from share_grants where user_id = $1 order by created_at desc`, [userId])).map(rowToShare);
}
async function revokeShare(userId, id) {
	const sql = await getSql();
	if (!(await sql.query(`select id from share_grants where id = $1 and user_id = $2`, [id, userId]))[0]) fail(404, "Share not found");
	await sql.query(`update share_grants set revoked_at = now() where id = $1 and user_id = $2`, [id, userId]);
	return { ok: true };
}
async function resolveShare(userId, token) {
	const sql = await getSql();
	const row = (await sql.query(`select * from share_grants where token = $1 limit 1`, [token]))[0];
	if (!row) fail(404, "Share not found");
	if (row.revoked_at) fail(403, "This share has been revoked");
	if (row.expires_at && new Date(row.expires_at).getTime() < Date.now()) fail(403, "This share has expired");
	const ownerId = row.user_id;
	const readOnly = ownerId !== userId;
	await sql.query(`update share_grants set access_count = access_count + 1, last_accessed_at = now() where id = $1`, [row.id]);
	const node = await getNodeByPath(ownerId, row.path);
	if (!node) fail(404, "Shared path is no longer available");
	if (node.isDir) {
		const items = await listDirectory(ownerId, row.path);
		return {
			grant: rowToShare(row),
			node,
			items,
			file: null,
			readOnly
		};
	}
	const file = await readFile(ownerId, row.path);
	return {
		grant: rowToShare(row),
		node,
		items: [],
		file,
		readOnly
	};
}
async function listComments(userId, path) {
	const sql = await getSql();
	const p = normalizePath(path);
	return (await sql.query(`select id, path, body, created_at, updated_at from file_comments
      where user_id = $1 and path = $2 order by created_at asc`, [userId, p])).map((r) => ({
		id: r.id,
		path: r.path,
		body: r.body,
		createdAt: String(r.created_at),
		updatedAt: String(r.updated_at)
	}));
}
async function addComment(userId, path, body) {
	const p = normalizePath(path);
	if (!await getNodeByPath(userId, p)) fail(404, "File not found");
	const text = String(body || "").trim().slice(0, 4e3);
	if (!text) fail(400, "Comment required");
	const sql = await getSql();
	const id = uid("cmt");
	await sql.query(`insert into file_comments (id, user_id, path, body, created_at, updated_at) values ($1,$2,$3,$4,now(),now())`, [
		id,
		userId,
		p,
		text
	]);
	return (await listComments(userId, p)).find((c) => c.id === id);
}
async function deleteComment(userId, id) {
	await (await getSql()).query(`delete from file_comments where id = $1 and user_id = $2`, [id, userId]);
	return { ok: true };
}
async function setTags(userId, path, tags) {
	const p = normalizePath(path);
	if (!await getNodeByPath(userId, p)) fail(404, "Not found");
	const clean = [...new Set(tags.map((t) => String(t).trim().toLowerCase().slice(0, 32)).filter(Boolean))].slice(0, 16);
	const sql = await getSql();
	await sql.query(`delete from file_tags where user_id = $1 and path = $2`, [userId, p]);
	for (const tag of clean) await sql.query(`insert into file_tags (user_id, path, tag, created_at) values ($1,$2,$3,now())`, [
		userId,
		p,
		tag
	]);
	return {
		path: p,
		tags: clean
	};
}
async function listTags(userId, path) {
	const sql = await getSql();
	if (path) return (await sql.query(`select tag from file_tags where user_id = $1 and path = $2 order by tag`, [userId, normalizePath(path)])).map((r) => r.tag);
	return (await sql.query(`select tag, count(*) as c from file_tags where user_id = $1 group by tag order by c desc, tag`, [userId])).map((r) => ({
		tag: r.tag,
		count: Number(r.c) || 0
	}));
}
async function filesByTag(userId, tag) {
	const rows = await (await getSql()).query(`select path from file_tags where user_id = $1 and tag = $2 order by path`, [userId, tag.trim().toLowerCase()]);
	const out = [];
	for (const r of rows) {
		const n = await getNodeByPath(userId, r.path);
		if (n) out.push(n);
	}
	return out;
}
async function thumbnailFor(userId, path) {
	const file = await readFile(userId, path);
	if (!isImageMime(file.mimeType, file.name)) fail(400, "Not an image");
	const mime = file.mimeType || "image/png";
	if (file.encoding === "base64") return {
		path: file.path,
		mimeType: mime,
		dataUrl: `data:${mime};base64,${file.content}`,
		size: file.size
	};
	if (mime === "image/svg+xml" || file.name.endsWith(".svg")) return {
		path: file.path,
		mimeType: mime,
		dataUrl: `data:image/svg+xml,${encodeURIComponent(file.content)}`,
		size: file.size
	};
	fail(400, "Unsupported image encoding");
}
async function createZipArchive(userId, paths, destParent, name, onProgress) {
	const parent = normalizePath(destParent || "/Home/Documents");
	const zipName = safeName(name.endsWith(".zip") ? name : `${name}.zip`);
	const entries = [];
	const files = [];
	for (const raw of paths) {
		const p = normalizePath(raw);
		const node = await getNodeByPath(userId, p);
		if (!node) continue;
		if (node.isDir) {
			const tree = await getTree(userId, p);
			const rootParent = parentPath(p) || "/";
			const prefix = rootParent === "/" ? "" : rootParent;
			for (const n of tree) {
				const rel = prefix ? n.path.slice(prefix.length).replace(/^\//, "") : n.path.replace(/^\//, "");
				if (n.isDir) entries.push({
					path: rel || n.name,
					data: /* @__PURE__ */ new Uint8Array(0),
					isDir: true
				});
				else files.push({
					path: n.path,
					rel: rel || n.name
				});
			}
		} else files.push({
			path: p,
			rel: node.name
		});
	}
	let i = 0;
	for (const fp of files) {
		const file = await readFile(userId, fp.path);
		const data = file.encoding === "base64" ? base64ToBytes(file.content) : new TextEncoder().encode(file.content);
		entries.push({
			path: fp.rel,
			data
		});
		i += 1;
		if (onProgress) await onProgress(i / Math.max(1, files.length));
	}
	const bytes = encodeZip(entries);
	if (bytes.length > 15e5) fail(413, "Archive exceeds maximum file size");
	return await createFile(userId, parent, zipName, bytesToBase64(bytes), "base64");
}
async function extractZipArchive(userId, zipPath, destParent, onProgress) {
	const dest = normalizePath(destParent || "/Home/Downloads");
	await mkdirp(userId, dest);
	const file = await readFile(userId, zipPath);
	if (file.encoding !== "base64" && file.mimeType !== "application/zip") fail(400, "Not a zip archive");
	const { entries, skipped } = decodeZip(file.encoding === "base64" ? base64ToBytes(file.content) : new TextEncoder().encode(file.content), dest);
	const created = [];
	let i = 0;
	for (const e of entries) {
		const parent = parentPath(e.path) || dest;
		await mkdirp(userId, parent);
		if (e.isDir) try {
			await mkdirp(userId, e.path);
		} catch {}
		else {
			const name = basename(e.path);
			const textish = isTextMime(null, name);
			const existing = await getNodeByPath(userId, e.path);
			const content = textish ? utf8FromBytes(e.content) : bytesToBase64(e.content);
			const enc = textish ? "utf8" : "base64";
			if (existing && !existing.isDir) await writeFile(userId, e.path, content, enc);
			else if (!existing) created.push(await createFile(userId, parent, name, content, enc));
		}
		i += 1;
		if (onProgress) await onProgress(i / Math.max(1, entries.length));
	}
	return {
		created: created.length,
		skipped,
		dest
	};
}
async function listZipEntries(userId, zipPath) {
	const file = await readFile(userId, zipPath);
	const { entries, skipped, uncompressed } = decodeZip(file.encoding === "base64" ? base64ToBytes(file.content) : new TextEncoder().encode(file.content), "/inspect");
	return {
		path: file.path,
		name: file.name,
		size: file.size,
		uncompressed,
		entries: entries.map((e) => ({
			path: e.path.replace(/^\/inspect\/?/, ""),
			isDir: e.isDir,
			size: e.content.length
		})),
		skipped
	};
}
async function bulkTag(userId, paths, tags) {
	const r = emptyBulk();
	for (const path of paths) try {
		const out = await setTags(userId, path, tags);
		r.succeeded.push(out);
	} catch (err) {
		r.failed.push({
			path,
			error: err instanceof Error ? err.message : "Failed"
		});
	}
	return finishBulk(r);
}
export { addComment, bulkCopy, bulkDelete, bulkMove, bulkRestore, bulkTag, bulkTrash, createShare, createZipArchive, deleteComment, extractZipArchive, filesByTag, listComments, listShares, listTags, listZipEntries, resolveShare, revokeShare, setTags, thumbnailFor };
