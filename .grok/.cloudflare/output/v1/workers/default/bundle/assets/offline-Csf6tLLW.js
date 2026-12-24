// src/lib/trosmos/offline.ts
/** IndexedDB-backed offline mutation queue for Notes, Tasks, and VFS metadata. */
var DB_NAME = "trosmos-offline";
var STORE = "mutations";
function openDb() {
	return new Promise((resolve, reject) => {
		const req = indexedDB.open(DB_NAME, 1);
		req.onupgradeneeded = () => {
			const db = req.result;
			if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: "id" });
		};
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error);
	});
}
async function enqueueLocal(op, payload, idempotencyKey) {
	const rec = {
		id: idempotencyKey || `off_${Date.now().toString(16)}_${Math.random().toString(16).slice(2, 8)}`,
		idempotencyKey: idempotencyKey || `off_${Date.now().toString(16)}_${Math.random().toString(16).slice(2, 8)}`,
		op,
		payload,
		status: "pending",
		createdAt: Date.now(),
		attempts: 0
	};
	rec.id = rec.idempotencyKey;
	const db = await openDb();
	await new Promise((resolve, reject) => {
		const tx = db.transaction(STORE, "readwrite");
		tx.objectStore(STORE).put(rec);
		tx.oncomplete = () => resolve();
		tx.onerror = () => reject(tx.error);
	});
	db.close();
	return rec;
}
async function listQueued() {
	if (typeof indexedDB === "undefined") return [];
	const db = await openDb();
	const rows = await new Promise((resolve, reject) => {
		const req = db.transaction(STORE, "readonly").objectStore(STORE).getAll();
		req.onsuccess = () => resolve(req.result || []);
		req.onerror = () => reject(req.error);
	});
	db.close();
	return rows.sort((a, b) => a.createdAt - b.createdAt);
}
async function updateQueued(id, patch) {
	const db = await openDb();
	await new Promise((resolve, reject) => {
		const tx = db.transaction(STORE, "readwrite");
		const store = tx.objectStore(STORE);
		const get = store.get(id);
		get.onsuccess = () => {
			const cur = get.result;
			if (!cur) return;
			store.put({
				...cur,
				...patch
			});
		};
		tx.oncomplete = () => resolve();
		tx.onerror = () => reject(tx.error);
	});
	db.close();
}
async function removeQueued(id) {
	const db = await openDb();
	await new Promise((resolve, reject) => {
		const tx = db.transaction(STORE, "readwrite");
		tx.objectStore(STORE).delete(id);
		tx.oncomplete = () => resolve();
		tx.onerror = () => reject(tx.error);
	});
	db.close();
}
function isBrowserOnline() {
	if (typeof navigator === "undefined") return true;
	return navigator.onLine;
}
async function flushQueue(apply) {
	const rows = await listQueued();
	let applied = 0;
	let failed = 0;
	let stuck = 0;
	for (const rec of rows) {
		if (rec.status === "applied") {
			await removeQueued(rec.id);
			continue;
		}
		if (rec.status === "error" && rec.attempts >= 5) {
			stuck += 1;
			continue;
		}
		await updateQueued(rec.id, {
			status: "syncing",
			attempts: rec.attempts + 1
		});
		try {
			await apply(rec);
			await removeQueued(rec.id);
			applied += 1;
		} catch (err) {
			failed += 1;
			await updateQueued(rec.id, {
				status: "error",
				error: err instanceof Error ? err.message : "Failed"
			});
		}
	}
	return {
		applied,
		failed,
		stuck
	};
}
export { listQueued as i, flushQueue as n, isBrowserOnline as r, enqueueLocal as t };

//# sourceMappingURL=offline-Csf6tLLW.js.map