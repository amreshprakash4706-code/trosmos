import { createHash } from "node:crypto";
import { r as getSql } from "./db-CKlq0bnm.js";
import { n as fail } from "./errors-kkf-wnkX.js";
import { S as safeName, T as uid, _ as mimeFromName, g as joinPath, h as isTextMime, i as MAX_STORAGE_BYTES, m as isSystemPath, n as MAX_FILES_PER_USER, o as basename, r as MAX_FILE_SIZE_BYTES, v as normalizePath, y as parentPath } from "./core-Bo3BzTQ8.js";
// src/lib/trosmos/vfs.server.ts
function truthy(v) {
	return v === true || v === 1 || v === "t" || v === "true" || v === "1";
}
function num(v) {
	const n = typeof v === "number" ? v : Number(v);
	return Number.isFinite(n) ? n : 0;
}
function rowToNode(row) {
	if (!row) return null;
	let metadata = null;
	if (row.metadata_json) try {
		metadata = JSON.parse(row.metadata_json);
	} catch {
		metadata = null;
	}
	return {
		id: row.id,
		name: row.name,
		path: row.path,
		isDir: truthy(row.is_dir),
		mimeType: row.mime_type,
		size: num(row.size),
		isTrashed: truthy(row.is_trashed),
		version: num(row.version) || 1,
		contentHash: row.content_hash,
		metadata,
		createdAt: String(row.created_at),
		updatedAt: String(row.updated_at),
		accessedAt: row.accessed_at ? String(row.accessed_at) : null,
		originalPath: row.original_path,
		encoding: row.content_encoding === "base64" ? "base64" : "utf8"
	};
}
function hashContent(body) {
	return createHash("sha256").update(body || "", "utf8").digest("hex");
}
function byteSize(body, encoding) {
	if (encoding === "base64") {
		const clean = body.replace(/\s/g, "");
		const padding = clean.endsWith("==") ? 2 : clean.endsWith("=") ? 1 : 0;
		return Math.max(0, Math.floor(clean.length * 3 / 4) - padding);
	}
	return new TextEncoder().encode(body).length;
}
async function getRow(sql, userId, path, includeTrash = false) {
	const p = normalizePath(path);
	if (includeTrash) return (await sql.query(`select * from vfs_nodes where user_id = $1 and path = $2 limit 1`, [userId, p]))[0];
	return (await sql.query(`select * from vfs_nodes where user_id = $1 and path = $2 and is_trashed = false limit 1`, [userId, p]))[0];
}
async function storageUsed(sql, userId) {
	return num((await sql.query(`select coalesce(sum(size), 0) as s from vfs_nodes where user_id = $1 and is_trashed = false`, [userId]))[0]?.s);
}
async function fileCount(sql, userId) {
	return num((await sql.query(`select count(*) as c from vfs_nodes where user_id = $1 and is_trashed = false`, [userId]))[0]?.c);
}
async function enforceQuota(sql, userId, additionalBytes, additionalFiles = 0) {
	if (await storageUsed(sql, userId) + additionalBytes > 52428800) fail(413, "Storage quota exceeded", "QUOTA");
	if (await fileCount(sql, userId) + additionalFiles >= 4e3) fail(413, "Maximum number of files reached", "QUOTA");
}
async function syncStorage(sql, userId) {
	const used = await storageUsed(sql, userId);
	await sql.query(`update os_profiles set storage_used = $1, updated_at = now() where user_id = $2`, [used, userId]);
}
async function getNodeByPath(userId, path) {
	return rowToNode(await getRow(await getSql(), userId, path) ?? null);
}
async function listDirectory(userId, path = "/Home", opts = {}) {
	const sql = await getSql();
	const parent = await getRow(sql, userId, normalizePath(path));
	if (!parent || !truthy(parent.is_dir)) fail(404, "Directory not found");
	let rows = await sql.query(`select id, user_id, workspace_id, parent_id, name, path, is_dir, mime_type, size,
            content_encoding, content_hash, is_trashed, trashed_at, original_path, version,
            metadata_json, accessed_at, created_at, updated_at
       from vfs_nodes
      where user_id = $1 and parent_id = $2 and is_trashed = false
      order by is_dir desc, lower(name) asc`, [userId, parent.id]);
	if (opts.q) {
		const q = opts.q.toLowerCase();
		rows = rows.filter((r) => r.name.toLowerCase().includes(q) || r.path.toLowerCase().includes(q));
	}
	const nodes = rows.map((r) => rowToNode(r));
	if (opts.sort === "size") nodes.sort((a, b) => b.size - a.size);
	else if (opts.sort === "modified") nodes.sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
	else if (opts.sort === "name") nodes.sort((a, b) => a.name.localeCompare(b.name));
	if (nodes.length) try {
		const tags = await sql.query(`select path, tag from file_tags where user_id = $1 and path = any($2::text[])`, [userId, nodes.map((n) => n.path)]);
		const map = /* @__PURE__ */ new Map();
		for (const t of tags) {
			const arr = map.get(t.path) || [];
			arr.push(t.tag);
			map.set(t.path, arr);
		}
		for (const n of nodes) n.tags = map.get(n.path) || [];
	} catch {}
	return nodes;
}
async function createFolder(userId, parentPathInput, name) {
	const sql = await getSql();
	const parentP = normalizePath(parentPathInput || "/Home");
	const clean = safeName(name);
	const fullPath = joinPath(parentP, clean);
	if (await getRow(sql, userId, fullPath)) fail(409, "A file or folder with that name already exists");
	const parent = await getRow(sql, userId, parentP);
	if (!parent || !truthy(parent.is_dir)) fail(404, "Parent directory not found");
	await enforceQuota(sql, userId, 0, 1);
	const id = uid("fil");
	await sql.query(`insert into vfs_nodes (id, user_id, workspace_id, parent_id, name, path, is_dir, size, created_at, updated_at)
     values ($1,$2,$3,$4,$5,$6,true,0,now(),now())`, [
		id,
		userId,
		parent.workspace_id,
		parent.id,
		clean,
		fullPath
	]);
	const node = await getNodeByPath(userId, fullPath);
	if (!node) fail(500, "Failed to create folder");
	return node;
}
async function createFile(userId, parentPathInput, name, content = "", encoding = "utf8") {
	const sql = await getSql();
	const parentP = normalizePath(parentPathInput || "/Home/Documents");
	const clean = safeName(name);
	const fullPath = joinPath(parentP, clean);
	const mime = mimeFromName(clean);
	const body = typeof content === "string" ? content : String(content ?? "");
	const enc = encoding === "base64" || !isTextMime(mime, clean) ? encoding : "utf8";
	const size = byteSize(body, enc);
	if (size > 15e5) fail(413, `File exceeds maximum size of ${MAX_FILE_SIZE_BYTES} bytes`);
	if (await getRow(sql, userId, fullPath)) fail(409, "A file or folder with that name already exists");
	const parent = await getRow(sql, userId, parentP);
	if (!parent || !truthy(parent.is_dir)) fail(404, "Parent directory not found");
	await enforceQuota(sql, userId, size, 1);
	const id = uid("fil");
	const hash = hashContent(body);
	await sql.query(`insert into vfs_nodes
      (id, user_id, workspace_id, parent_id, name, path, is_dir, mime_type, size, content, content_encoding, content_hash, version, created_at, updated_at)
     values ($1,$2,$3,$4,$5,$6,false,$7,$8,$9,$10,$11,1,now(),now())`, [
		id,
		userId,
		parent.workspace_id,
		parent.id,
		clean,
		fullPath,
		mime,
		size,
		body,
		enc,
		hash
	]);
	await syncStorage(sql, userId);
	const node = await getNodeByPath(userId, fullPath);
	if (!node) fail(500, "Failed to create file");
	return node;
}
async function readFile(userId, path) {
	const sql = await getSql();
	const row = await getRow(sql, userId, path);
	if (!row) fail(404, "File not found");
	if (truthy(row.is_dir)) fail(400, "Cannot read a directory as a file");
	await sql.query(`update vfs_nodes set accessed_at = now() where id = $1`, [row.id]);
	return {
		...rowToNode(row),
		content: row.content ?? "",
		encoding: row.content_encoding === "base64" ? "base64" : "utf8"
	};
}
async function writeFile(userId, path, content, encoding) {
	const sql = await getSql();
	const p = normalizePath(path);
	const row = await getRow(sql, userId, p);
	if (!row) fail(404, "File not found");
	if (truthy(row.is_dir)) fail(400, "Cannot write to a directory");
	const mime = row.mime_type || mimeFromName(row.name);
	const enc = encoding || (row.content_encoding === "base64" ? "base64" : "utf8");
	const body = String(content ?? "");
	const size = byteSize(body, enc);
	if (size > 15e5) fail(413, `File exceeds maximum size of ${MAX_FILE_SIZE_BYTES} bytes`);
	const delta = size - num(row.size);
	if (delta > 0) await enforceQuota(sql, userId, delta);
	const hash = hashContent(body);
	const nextVersion = (num(row.version) || 1) + 1;
	await sql.query(`insert into vfs_versions (id, file_id, user_id, version, size, content, content_encoding, content_hash, mime_type, created_at)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,now())`, [
		uid("ver"),
		row.id,
		userId,
		num(row.version) || 1,
		num(row.size),
		row.content,
		row.content_encoding || "utf8",
		row.content_hash,
		row.mime_type
	]);
	const extraCount = num((await sql.query(`select count(*) as c from vfs_versions where file_id = $1`, [row.id]))[0]?.c);
	if (extraCount > 20) await sql.query(`delete from vfs_versions where id in (
         select id from vfs_versions where file_id = $1 order by version asc limit $2
       )`, [row.id, extraCount - 20]);
	await sql.query(`update vfs_nodes
        set content = $1, content_encoding = $2, size = $3, content_hash = $4, version = $5, mime_type = $6, updated_at = now()
      where id = $7 and user_id = $8`, [
		body,
		enc,
		size,
		hash,
		nextVersion,
		mime,
		row.id,
		userId
	]);
	await syncStorage(sql, userId);
	return readFile(userId, p);
}
async function listVersions(userId, path) {
	const sql = await getSql();
	const row = await getRow(sql, userId, path);
	if (!row) fail(404, "File not found");
	const versions = await sql.query(`select version, size, content_hash, mime_type, created_at from vfs_versions
      where file_id = $1 and user_id = $2 order by version desc`, [row.id, userId]);
	return {
		path: normalizePath(path),
		currentVersion: num(row.version),
		versions: [{
			version: num(row.version),
			size: num(row.size),
			contentHash: row.content_hash,
			createdAt: String(row.updated_at),
			current: true
		}, ...versions.map((v) => ({
			version: num(v.version),
			size: num(v.size),
			contentHash: v.content_hash,
			mimeType: v.mime_type,
			createdAt: String(v.created_at),
			current: false
		}))]
	};
}
async function restoreVersion(userId, path, versionNumber) {
	const sql = await getSql();
	const row = await getRow(sql, userId, path);
	if (!row) fail(404, "File not found");
	if (truthy(row.is_dir)) fail(400, "Cannot restore versions of a directory");
	const ver = Number(versionNumber);
	if (!Number.isFinite(ver) || ver < 1) fail(400, "Invalid version number");
	if (ver === num(row.version)) return readFile(userId, path);
	const snap = await sql.query(`select * from vfs_versions where file_id = $1 and user_id = $2 and version = $3`, [
		row.id,
		userId,
		ver
	]);
	if (!snap[0]) fail(404, "Version not found");
	return writeFile(userId, path, snap[0].content ?? "", snap[0].content_encoding === "base64" ? "base64" : "utf8");
}
async function renameNode(userId, path, newName) {
	const sql = await getSql();
	const p = normalizePath(path);
	if (isSystemPath(p)) fail(403, "Cannot rename system folders");
	const row = await getRow(sql, userId, p);
	if (!row) fail(404, "Not found");
	const clean = safeName(newName);
	const parent = parentPath(p) || "/";
	const newPath = joinPath(parent, clean);
	if (newPath === p) return rowToNode(row);
	if (await getRow(sql, userId, newPath)) fail(409, "Name already exists");
	if (truthy(row.is_dir)) {
		const descendants = await sql.query(`select id, path from vfs_nodes where user_id = $1 and path like $2`, [userId, p + "/%"]);
		for (const d of descendants) await sql.query(`update vfs_nodes set path = $1, updated_at = now() where id = $2`, [newPath + d.path.slice(p.length), d.id]);
	}
	await sql.query(`update vfs_nodes set name = $1, path = $2, updated_at = now() where id = $3`, [
		clean,
		newPath,
		row.id
	]);
	const node = await getNodeByPath(userId, newPath);
	if (!node) fail(500, "Rename failed");
	return node;
}
async function moveNode(userId, path, newParentPath) {
	const sql = await getSql();
	const p = normalizePath(path);
	const destParent = normalizePath(newParentPath || "/Home");
	if (isSystemPath(p)) fail(403, "Cannot move system folders");
	const row = await getRow(sql, userId, p);
	if (!row) fail(404, "Not found");
	const parentRow = await getRow(sql, userId, destParent);
	if (!parentRow || !truthy(parentRow.is_dir)) fail(404, "Destination directory not found");
	if (truthy(row.is_dir) && (destParent === p || destParent.startsWith(p + "/"))) fail(400, "Cannot move a folder into itself");
	const newPath = joinPath(destParent, row.name);
	if (await getRow(sql, userId, newPath)) fail(409, "An item with that name already exists in the destination");
	if (truthy(row.is_dir)) {
		const descendants = await sql.query(`select id, path from vfs_nodes where user_id = $1 and path like $2`, [userId, p + "/%"]);
		for (const d of descendants) await sql.query(`update vfs_nodes set path = $1, updated_at = now() where id = $2`, [newPath + d.path.slice(p.length), d.id]);
	}
	await sql.query(`update vfs_nodes set parent_id = $1, path = $2, workspace_id = $3, updated_at = now() where id = $4`, [
		parentRow.id,
		newPath,
		parentRow.workspace_id,
		row.id
	]);
	const node = await getNodeByPath(userId, newPath);
	if (!node) fail(500, "Move failed");
	return node;
}
async function copyNode(userId, path, destParentPath, newName = null) {
	const sql = await getSql();
	const p = normalizePath(path);
	const destParent = normalizePath(destParentPath || "/Home");
	const src = await getRow(sql, userId, p);
	if (!src) fail(404, "Source not found");
	const parentRow = await getRow(sql, userId, destParent);
	if (!parentRow || !truthy(parentRow.is_dir)) fail(404, "Destination directory not found");
	const targetName = safeName(newName || src.name);
	const newPath = joinPath(destParent, targetName);
	if (await getRow(sql, userId, newPath)) fail(409, "An item with that name already exists in the destination");
	const toCopy = [src];
	if (truthy(src.is_dir)) {
		const kids = await sql.query(`select * from vfs_nodes where user_id = $1 and path like $2 and is_trashed = false order by path`, [userId, p + "/%"]);
		toCopy.push(...kids);
	}
	let totalSize = 0;
	for (const n of toCopy) totalSize += num(n.size);
	await enforceQuota(sql, userId, totalSize, toCopy.length);
	const idMap = /* @__PURE__ */ new Map();
	for (const n of toCopy) {
		const destPath = newPath + (n.path === p ? "" : n.path.slice(p.length));
		const newId = uid("fil");
		idMap.set(n.id, newId);
		const newParentId = n.id === src.id ? parentRow.id : idMap.get(n.parent_id || "") || parentRow.id;
		await sql.query(`insert into vfs_nodes
        (id, user_id, workspace_id, parent_id, name, path, is_dir, mime_type, size, content, content_encoding, content_hash, version, created_at, updated_at)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,1,now(),now())`, [
			newId,
			userId,
			parentRow.workspace_id,
			newParentId,
			n.id === src.id ? targetName : n.name,
			destPath,
			truthy(n.is_dir),
			n.mime_type,
			num(n.size),
			n.content,
			n.content_encoding || "utf8",
			n.content_hash
		]);
	}
	await syncStorage(sql, userId);
	const node = await getNodeByPath(userId, newPath);
	if (!node) fail(500, "Copy failed");
	return node;
}
async function trashNode(userId, path) {
	const sql = await getSql();
	const p = normalizePath(path);
	if (isSystemPath(p)) fail(403, "Cannot delete system folders");
	const row = await getRow(sql, userId, p);
	if (!row) fail(404, "Not found");
	const trashRoot = await getRow(sql, userId, "/Trash");
	const nodes = await sql.query(`select * from vfs_nodes where user_id = $1 and is_trashed = false and (path = $2 or path like $3) order by path`, [
		userId,
		p,
		p + "/%"
	]);
	for (const n of nodes) {
		const relative = n.path === p ? "" : n.path.slice(p.length);
		const trashPath = n.path === p ? `/Trash/${n.id}_${n.name}` : `/Trash/${row.id}_${row.name}${relative}`;
		const newParent = n.path === p ? trashRoot?.id || null : n.parent_id;
		await sql.query(`update vfs_nodes
          set is_trashed = true, trashed_at = now(), original_path = $1, path = $2, parent_id = $3, updated_at = now()
        where id = $4`, [
			n.path,
			trashPath,
			newParent,
			n.id
		]);
	}
	return {
		ok: true,
		path: p
	};
}
async function restoreNode(userId, path) {
	const sql = await getSql();
	const p = normalizePath(path);
	const row = (await sql.query(`select * from vfs_nodes where user_id = $1 and path = $2 and is_trashed = true limit 1`, [userId, p]))[0] || (await sql.query(`select * from vfs_nodes where user_id = $1 and original_path = $2 and is_trashed = true limit 1`, [userId, p]))[0];
	if (!row) fail(404, "Not found in trash");
	const targetPath = row.original_path || p;
	if (await getRow(sql, userId, targetPath)) fail(409, "A non-trashed item already exists at this path");
	const parent = parentPath(targetPath);
	if (parent && parent !== "/") {
		const parentLive = await getRow(sql, userId, parent);
		if (!parentLive || !truthy(parentLive.is_dir)) fail(409, "Cannot restore: original parent directory is missing");
	}
	const trashPrefix = row.path;
	const nodes = await sql.query(`select * from vfs_nodes where user_id = $1 and is_trashed = true and (path = $2 or path like $3) order by path`, [
		userId,
		trashPrefix,
		trashPrefix + "/%"
	]);
	for (const n of nodes) {
		const orig = n.original_path;
		if (!orig) continue;
		let parentId = null;
		const pp = parentPath(orig);
		if (pp && pp !== "/") parentId = (await getRow(sql, userId, pp) || (await sql.query(`select * from vfs_nodes where user_id = $1 and original_path = $2 limit 1`, [userId, pp]))[0])?.id || null;
		if (n.id === row.id && parent && parent !== "/") parentId = (await getRow(sql, userId, parent))?.id || null;
		await sql.query(`update vfs_nodes set is_trashed = false, trashed_at = null, path = $1, original_path = null, parent_id = $2, updated_at = now() where id = $3`, [
			orig,
			parentId,
			n.id
		]);
	}
	const node = await getNodeByPath(userId, targetPath);
	if (!node) fail(500, "Restore failed");
	return node;
}
async function permanentlyDelete(userId, path) {
	const sql = await getSql();
	const p = normalizePath(path);
	if (isSystemPath(p)) fail(403, "Cannot permanently delete system folders");
	const root = (await sql.query(`select * from vfs_nodes where user_id = $1 and path = $2 limit 1`, [userId, p]))[0] || (await sql.query(`select * from vfs_nodes where user_id = $1 and original_path = $2 limit 1`, [userId, p]))[0];
	if (!root) fail(404, "Not found");
	const prefix = root.path;
	await sql.query(`delete from vfs_nodes where user_id = $1 and (path = $2 or path like $3)`, [
		userId,
		prefix,
		prefix + "/%"
	]);
	await syncStorage(sql, userId);
	return { ok: true };
}
async function emptyTrash(userId) {
	const sql = await getSql();
	const rows = await sql.query(`select id from vfs_nodes where user_id = $1 and is_trashed = true`, [userId]);
	await sql.query(`delete from vfs_nodes where user_id = $1 and is_trashed = true`, [userId]);
	await syncStorage(sql, userId);
	return {
		ok: true,
		deleted: rows.length
	};
}
async function listTrash(userId) {
	const all = await (await getSql()).query(`select * from vfs_nodes where user_id = $1 and is_trashed = true order by trashed_at desc`, [userId]);
	const trashedIds = new Set(all.map((r) => r.id));
	return all.filter((r) => !r.parent_id || !trashedIds.has(r.parent_id)).map((r) => {
		const node = rowToNode(r);
		if (r.original_path) node.path = r.original_path;
		node.trashPath = r.path;
		node.originalPath = r.original_path;
		return node;
	});
}
async function searchFiles(userId, query, limit = 50) {
	const sql = await getSql();
	const raw = String(query || "").trim();
	if (!raw) return [];
	const q = `%${raw}%`;
	const cap = Math.min(limit, 100);
	const nodes = (await sql.query(`select id, user_id, workspace_id, parent_id, name, path, is_dir, mime_type, size, content_encoding, content_hash,
            is_trashed, trashed_at, original_path, version, metadata_json, accessed_at, created_at, updated_at
       from vfs_nodes
      where user_id = $1 and is_trashed = false and (name ilike $2 or path ilike $2)
      order by is_dir desc, lower(name) asc
      limit $3`, [
		userId,
		q,
		cap
	])).map((r) => rowToNode(r));
	if (nodes.length >= cap || raw.length < 2) return nodes;
	const seen = new Set(nodes.map((n) => n.id));
	const contentHits = await sql.query(`select id, user_id, workspace_id, parent_id, name, path, is_dir, mime_type, size, content_encoding, content_hash,
            is_trashed, trashed_at, original_path, version, metadata_json, accessed_at, created_at, updated_at
       from vfs_nodes
      where user_id = $1 and is_trashed = false and is_dir = false and content is not null and content ilike $2
      limit $3`, [
		userId,
		q,
		cap
	]);
	for (const row of contentHits) {
		if (seen.has(row.id)) continue;
		nodes.push(rowToNode(row));
		seen.add(row.id);
		if (nodes.length >= cap) break;
	}
	return nodes;
}
async function getTree(userId, root = "/Home") {
	const sql = await getSql();
	const p = normalizePath(root);
	return (await sql.query(`select id, user_id, workspace_id, parent_id, name, path, is_dir, mime_type, size, content_encoding, content_hash,
            is_trashed, trashed_at, original_path, version, metadata_json, accessed_at, created_at, updated_at
       from vfs_nodes
      where user_id = $1 and is_trashed = false and (path = $2 or path like $3)
      order by path`, [
		userId,
		p,
		p + "/%"
	])).map((r) => rowToNode(r));
}
async function getStorageStats(userId) {
	const sql = await getSql();
	const used = await storageUsed(sql, userId);
	const count = await fileCount(sql, userId);
	return {
		used,
		profileUsed: num((await sql.query(`select storage_used from os_profiles where user_id = $1`, [userId]))[0]?.storage_used),
		limit: MAX_STORAGE_BYTES,
		files: count,
		maxFiles: MAX_FILES_PER_USER,
		maxFileSize: MAX_FILE_SIZE_BYTES
	};
}
async function setFavorite(userId, path, title, on = true) {
	const sql = await getSql();
	const p = normalizePath(path);
	if (on) {
		const node = await getRow(sql, userId, p);
		await sql.query(`insert into favorites (user_id, path, title, created_at) values ($1,$2,$3,now())
       on conflict (user_id, path) do update set title = excluded.title`, [
			userId,
			p,
			title || node?.name || basename(p)
		]);
	} else await sql.query(`delete from favorites where user_id = $1 and path = $2`, [userId, p]);
	return {
		ok: true,
		path: p,
		favorite: on
	};
}
async function listFavorites(userId) {
	return (await getSql()).query(`select path, title, created_at from favorites where user_id = $1 order by created_at desc`, [userId]);
}
async function touchRecent(userId, kind, ref, title, path) {
	const sql = await getSql();
	await sql.query(`delete from recent_items where user_id = $1 and kind = $2 and ref = $3`, [
		userId,
		kind,
		ref
	]);
	await sql.query(`insert into recent_items (id, user_id, kind, ref, title, path, accessed_at) values ($1,$2,$3,$4,$5,$6,now())`, [
		uid("rec"),
		userId,
		kind,
		ref,
		title,
		path || null
	]);
	await sql.query(`delete from recent_items where id in (
       select id from recent_items where user_id = $1 order by accessed_at desc offset 80
     )`, [userId]);
}
async function listRecent(userId, limit = 40) {
	return (await getSql()).query(`select id, kind, ref, title, path, accessed_at from recent_items where user_id = $1 order by accessed_at desc limit $2`, [userId, Math.min(limit, 80)]);
}
async function mkdirp(userId, path) {
	const sql = await getSql();
	const p = normalizePath(path);
	const existing = await getRow(sql, userId, p);
	if (existing) {
		if (!truthy(existing.is_dir)) fail(409, "A file exists at this path");
		return rowToNode(existing);
	}
	const parts = p.split("/").filter(Boolean);
	let cur = "/";
	let parentId = null;
	let workspaceId = null;
	let last;
	for (const part of parts) {
		cur = joinPath(cur, part);
		const row = await getRow(sql, userId, cur);
		if (row) {
			if (!truthy(row.is_dir)) fail(409, "A file exists at this path");
			parentId = row.id;
			workspaceId = row.workspace_id;
			last = row;
			continue;
		}
		const id = uid("fil");
		await sql.query(`insert into vfs_nodes (id, user_id, workspace_id, parent_id, name, path, is_dir, size, created_at, updated_at)
       values ($1,$2,$3,$4,$5,$6,true,0,now(),now())`, [
			id,
			userId,
			workspaceId,
			parentId,
			part,
			cur
		]);
		parentId = id;
		last = {
			id,
			user_id: userId,
			workspace_id: workspaceId,
			parent_id: parentId,
			name: part,
			path: cur,
			is_dir: true,
			mime_type: null,
			size: 0,
			content: null,
			content_encoding: "utf8",
			content_hash: null,
			is_trashed: false,
			trashed_at: null,
			original_path: null,
			version: 1,
			metadata_json: null,
			accessed_at: null,
			created_at: (/* @__PURE__ */ new Date()).toISOString(),
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		};
	}
	return rowToNode(last);
}
export { copyNode, createFile, createFolder, emptyTrash, getNodeByPath, getStorageStats, getTree, listDirectory, listFavorites, listRecent, listTrash, listVersions, mkdirp, moveNode, permanentlyDelete, readFile, renameNode, restoreNode, restoreVersion, searchFiles, setFavorite, touchRecent, trashNode, writeFile };

//# sourceMappingURL=vfs.server-GS5vnjiA.js.map