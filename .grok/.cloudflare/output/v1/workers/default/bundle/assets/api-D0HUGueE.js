import { n as createServerFn, p as TSS_SERVER_FUNCTION } from "./createMiddleware-_Hrk8Utv.js";
import { A as zipExtractInput, C as searchInput, D as validated, E as tagsInput, O as writeFileInput, S as restoreVersionInput, T as shellInput, _ as noteCreateInput, a as bulkPathsInput, b as renameInput, c as copyInput, d as createShareInput, f as deleteAccountInput, g as moveInput, h as memoryInput, i as bulkMoveInput, j as authMiddleware, k as zipCreateInput, l as createFileInput, m as listDirInput, n as aiChatInput, o as bulkTagInput, p as idInput, r as aiConfirmInput, s as clipboardPushInput, t as addCommentInput, u as createFolderInput, v as pathInput, w as settingsInput, x as resolveShareInput, y as profileInput } from "./schemas-DDveGC2s.js";
import { t as TrosmosError } from "./errors-kkf-wnkX.js";
// node_modules/@tanstack/start-server-core/dist/esm/createServerRpc.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
// src/lib/trosmos/api.ts?tss-serverfn-split
async function withUser(context, fn) {
	try {
		const { ensureBootstrapped } = await import("./platform.server-Bcfq571S.js");
		await ensureBootstrapped(context.userId, {});
		const out = await fn(context.userId);
		return JSON.parse(JSON.stringify(out ?? null));
	} catch (err) {
		if (err instanceof TrosmosError) throw err;
		const anyErr = err;
		if (anyErr?.status && anyErr.message) throw err;
		throw err;
	}
}
/** Narrow a server-fn JSON payload to a concrete client type. */
var bootOs_createServerFn_handler = createServerRpc({
	id: "2b037d53f43b857635066351cac76ff6b65e9b6222d11081223f2a6901782ac0",
	name: "bootOs",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => bootOs.__executeServer(opts));
var bootOs = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(bootOs_createServerFn_handler, async ({ context }) => {
	const platform = await import("./platform.server-Bcfq571S.js");
	const vfs = await import("./vfs.server-GS5vnjiA.js");
	await platform.ensureBootstrapped(context.userId, {});
	await platform.drainJobs(context.userId);
	const [profile, settings, workspaces, notifications, apps, stats, health, favorites, recent, capabilities, ai] = await Promise.all([
		platform.getProfile(context.userId),
		platform.getSettings(context.userId),
		platform.listWorkspaces(context.userId),
		platform.listNotifications(context.userId),
		platform.listInstalledApps(context.userId),
		vfs.getStorageStats(context.userId),
		platform.systemHealth(),
		vfs.listFavorites(context.userId),
		vfs.listRecent(context.userId, 20),
		platform.listCapabilities(context.userId),
		import("./ai.server-CjKJIz3v.js").then((m) => m.aiStatus())
	]);
	const reminders = await platform.dueReminders(context.userId);
	try {
		await (await import("./platform-extra.server-DgjZyaw1.js")).fireDueReminders(context.userId);
	} catch {}
	return JSON.parse(JSON.stringify({
		profile,
		settings,
		workspaces,
		notifications,
		apps,
		stats,
		health,
		favorites,
		recent,
		capabilities,
		ai,
		reminders
	}));
});
var listDirFn_createServerFn_handler = createServerRpc({
	id: "4f7dfe475519a898268accbd095b4fc53ba3d4ae2e061633cdafefcc4b31a25e",
	name: "listDirFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => listDirFn.__executeServer(opts));
var listDirFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(listDirInput)).handler(listDirFn_createServerFn_handler, async ({ context, data }) => withUser(context, async (userId) => {
	return (await import("./vfs.server-GS5vnjiA.js")).listDirectory(userId, data.path || "/Home", {
		sort: data.sort,
		q: data.q
	});
}));
var readFileFn_createServerFn_handler = createServerRpc({
	id: "df0f3460bd04f0d6863c0450bd43bef510c5ff48672727d0dab41a2d6438863c",
	name: "readFileFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => readFileFn.__executeServer(opts));
var readFileFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(pathInput)).handler(readFileFn_createServerFn_handler, async ({ context, data }) => withUser(context, async (userId) => {
	const vfs = await import("./vfs.server-GS5vnjiA.js");
	const { touchRecent } = vfs;
	const file = await vfs.readFile(userId, data.path);
	await touchRecent(userId, "file", file.id, file.name, file.path);
	return file;
}));
var createFolderFn_createServerFn_handler = createServerRpc({
	id: "dd8ac55468bf7e53a76edbd6ae0b81e225589e156f700ad7a397b892fecd3581",
	name: "createFolderFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => createFolderFn.__executeServer(opts));
var createFolderFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(createFolderInput)).handler(createFolderFn_createServerFn_handler, async ({ context, data }) => withUser(context, async (userId) => {
	const vfs = await import("./vfs.server-GS5vnjiA.js");
	const platform = await import("./platform.server-Bcfq571S.js");
	const node = await vfs.createFolder(userId, data.parent, data.name);
	await platform.audit(userId, "vfs.mkdir", "file", node.id, { path: node.path });
	return node;
}));
var createFileFn_createServerFn_handler = createServerRpc({
	id: "2da7c637c8ba11a472666a758ee443a55a1ed9a3cbdb70ec900a1d56ee2bdb19",
	name: "createFileFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => createFileFn.__executeServer(opts));
var createFileFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(createFileInput)).handler(createFileFn_createServerFn_handler, async ({ context, data }) => withUser(context, async (userId) => {
	const vfs = await import("./vfs.server-GS5vnjiA.js");
	const platform = await import("./platform.server-Bcfq571S.js");
	const node = await vfs.createFile(userId, data.parent, data.name, data.content || "", data.encoding || "utf8");
	await platform.audit(userId, "vfs.create", "file", node.id, { path: node.path });
	return node;
}));
var writeFileFn_createServerFn_handler = createServerRpc({
	id: "f89353919c66088a92424a18d37af7bd826531a546adedd68a2c1ed09a0310c1",
	name: "writeFileFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => writeFileFn.__executeServer(opts));
var writeFileFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(writeFileInput)).handler(writeFileFn_createServerFn_handler, async ({ context, data }) => withUser(context, async (userId) => {
	return (await import("./vfs.server-GS5vnjiA.js")).writeFile(userId, data.path, data.content, data.encoding);
}));
var renameFn_createServerFn_handler = createServerRpc({
	id: "dc7dd907b9716ec717e42a47a1da14d6d4803b2011acd15463d4d88e45ca35c2",
	name: "renameFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => renameFn.__executeServer(opts));
var renameFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(renameInput)).handler(renameFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs.server-GS5vnjiA.js").then((m) => m.renameNode(userId, data.path, data.name))));
var moveFn_createServerFn_handler = createServerRpc({
	id: "1952705e821b19ae0de48055dfcd20bc0ed9a37a80e1cc693a502fa171bbc435",
	name: "moveFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => moveFn.__executeServer(opts));
var moveFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(moveInput)).handler(moveFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs.server-GS5vnjiA.js").then((m) => m.moveNode(userId, data.path, data.destination))));
var copyFn_createServerFn_handler = createServerRpc({
	id: "a95ad243b561867f9076d336e3f321b30c7ec6cd362fd5d1e6406dcde83a5b17",
	name: "copyFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => copyFn.__executeServer(opts));
var copyFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(copyInput)).handler(copyFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs.server-GS5vnjiA.js").then((m) => m.copyNode(userId, data.path, data.destination, data.name || null))));
var trashFn_createServerFn_handler = createServerRpc({
	id: "baf7a83e2126ac20cf971cd32fd603eee63432fd0024bc3b7a9d344b32c0458d",
	name: "trashFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => trashFn.__executeServer(opts));
var trashFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(pathInput)).handler(trashFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs.server-GS5vnjiA.js").then((m) => m.trashNode(userId, data.path))));
var restoreFn_createServerFn_handler = createServerRpc({
	id: "13a789788eb74e6a9936a4cf6c746e7aed2c66669dc20620aeb9a430a34cf1a1",
	name: "restoreFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => restoreFn.__executeServer(opts));
var restoreFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(pathInput)).handler(restoreFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs.server-GS5vnjiA.js").then((m) => m.restoreNode(userId, data.path))));
var removeFn_createServerFn_handler = createServerRpc({
	id: "77fb417bd2f9fc8d724283bcbd7b15b31cb89dee9101b6ce65b62d29a3910bf1",
	name: "removeFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => removeFn.__executeServer(opts));
var removeFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(pathInput)).handler(removeFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs.server-GS5vnjiA.js").then((m) => m.permanentlyDelete(userId, data.path))));
var listTrashFn_createServerFn_handler = createServerRpc({
	id: "d15bd4a26ecb06802f528604241d39569e84474563d4f63197c246ab17245f64",
	name: "listTrashFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => listTrashFn.__executeServer(opts));
var listTrashFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listTrashFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./vfs.server-GS5vnjiA.js").then((m) => m.listTrash(userId))));
var emptyTrashFn_createServerFn_handler = createServerRpc({
	id: "c0b808ba6333adae97449d93b78852d2a7c90b7b756860325cf5392db9e56695",
	name: "emptyTrashFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => emptyTrashFn.__executeServer(opts));
var emptyTrashFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(emptyTrashFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./vfs.server-GS5vnjiA.js").then((m) => m.emptyTrash(userId))));
var searchFilesFn_createServerFn_handler = createServerRpc({
	id: "a4175a176774ea3b497074b7475d61362b28a277070b8ee9111e847d028904fc",
	name: "searchFilesFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => searchFilesFn.__executeServer(opts));
var searchFilesFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(searchInput)).handler(searchFilesFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs.server-GS5vnjiA.js").then((m) => m.searchFiles(userId, data.query))));
var treeFn_createServerFn_handler = createServerRpc({
	id: "2bb3ef14a3808ec9c7674d082f76e29fed86f05985255405ccace5f8d9833c5d",
	name: "treeFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => treeFn.__executeServer(opts));
var treeFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(treeFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs.server-GS5vnjiA.js").then((m) => m.getTree(userId, data.root || "/Home"))));
var statsFn_createServerFn_handler = createServerRpc({
	id: "d4fd65b48dbd4b5cb41a2a4ec11ef4fdcb2f130153ee59778a510af9d4216032",
	name: "statsFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => statsFn.__executeServer(opts));
var statsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(statsFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./vfs.server-GS5vnjiA.js").then((m) => m.getStorageStats(userId))));
var versionsFn_createServerFn_handler = createServerRpc({
	id: "46dcaa289d5bfe799e540566b92f84e7e136908aa2fe1d19a37a6ba437654410",
	name: "versionsFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => versionsFn.__executeServer(opts));
var versionsFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(pathInput)).handler(versionsFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs.server-GS5vnjiA.js").then((m) => m.listVersions(userId, data.path))));
var restoreVersionFn_createServerFn_handler = createServerRpc({
	id: "ac75ebe15ed6aded979cb49a630ee916565ff8fe5f60254dcc7246a3af44de9b",
	name: "restoreVersionFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => restoreVersionFn.__executeServer(opts));
var restoreVersionFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(restoreVersionInput)).handler(restoreVersionFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs.server-GS5vnjiA.js").then((m) => m.restoreVersion(userId, data.path, data.version))));
var favoriteFn_createServerFn_handler = createServerRpc({
	id: "f55eab66d3b5ca10b643f488cecc2172f476185db4b6e0c9757bf7e43e8cd384",
	name: "favoriteFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => favoriteFn.__executeServer(opts));
var favoriteFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(favoriteFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs.server-GS5vnjiA.js").then((m) => m.setFavorite(userId, data.path, data.title, data.on !== false))));
var listFavoritesFn_createServerFn_handler = createServerRpc({
	id: "2fe689c76ae92c16697b9d28e599d20eab14da9ad5c7dd1e62f5eb7daa317c2e",
	name: "listFavoritesFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => listFavoritesFn.__executeServer(opts));
var listFavoritesFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listFavoritesFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./vfs.server-GS5vnjiA.js").then((m) => m.listFavorites(userId))));
var recentFn_createServerFn_handler = createServerRpc({
	id: "0abf8ddec01b35d5b4639d6f2b0e51d1ce62d59f1cb01b37ff5a54d17a40bfa1",
	name: "recentFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => recentFn.__executeServer(opts));
var recentFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(recentFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./vfs.server-GS5vnjiA.js").then((m) => m.listRecent(userId))));
var getSettingsFn_createServerFn_handler = createServerRpc({
	id: "5d9834a115d138dfdbe2c157388aa46fe1304bee9f683ec2bdc818f546e067ad",
	name: "getSettingsFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => getSettingsFn.__executeServer(opts));
var getSettingsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getSettingsFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.getSettings(userId))));
var setSettingsFn_createServerFn_handler = createServerRpc({
	id: "2e2496372d6285b637ec070ec3241e09baed216235ad7451c8d01442ec21e8d9",
	name: "setSettingsFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => setSettingsFn.__executeServer(opts));
var setSettingsFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(settingsInput)).handler(setSettingsFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.setSettings(userId, data))));
var updateProfileFn_createServerFn_handler = createServerRpc({
	id: "5b2019cc892ef28dc84553a072b2c86e1829e218eb6db7bd62816825985f074d",
	name: "updateProfileFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => updateProfileFn.__executeServer(opts));
var updateProfileFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(profileInput)).handler(updateProfileFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.updateProfile(userId, data))));
var listNotificationsFn_createServerFn_handler = createServerRpc({
	id: "dab03e0436e898a648afcb0bc7c251d46f0d5397df84e3ec0fd6a4cbd2dc29fc",
	name: "listNotificationsFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => listNotificationsFn.__executeServer(opts));
var listNotificationsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listNotificationsFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.listNotifications(userId))));
var markNotifFn_createServerFn_handler = createServerRpc({
	id: "fb5fcdfa4a1f92b654c1e0df91732e226b2c056558843617ad7c944769ca153f",
	name: "markNotifFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => markNotifFn.__executeServer(opts));
var markNotifFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(markNotifFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.markNotificationRead(userId, data.id || "", Boolean(data.all)))));
var dismissNotifFn_createServerFn_handler = createServerRpc({
	id: "272829453228f33ee891e491f8d5911e825833dbf2640ee9018ad30d0756b837",
	name: "dismissNotifFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => dismissNotifFn.__executeServer(opts));
var dismissNotifFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(dismissNotifFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.dismissNotification(userId, data.id))));
var workspacesFn_createServerFn_handler = createServerRpc({
	id: "7547ea98d650ede1e4acdc8cf529bd68db6c92c7d6d94043f945861f1a5540d7",
	name: "workspacesFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => workspacesFn.__executeServer(opts));
var workspacesFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(workspacesFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.listWorkspaces(userId))));
var createWorkspaceFn_createServerFn_handler = createServerRpc({
	id: "294907340674902b8fb70d01387722ce568638758d10d047fa718f317c7d826c",
	name: "createWorkspaceFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => createWorkspaceFn.__executeServer(opts));
var createWorkspaceFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createWorkspaceFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.createWorkspace(userId, data.name, data.color))));
var switchWorkspaceFn_createServerFn_handler = createServerRpc({
	id: "bb98072c6c3e6da4d33745e3a3a66e2df0d7d10137526b21cd9f79c8c9f9315b",
	name: "switchWorkspaceFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => switchWorkspaceFn.__executeServer(opts));
var switchWorkspaceFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(switchWorkspaceFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.switchWorkspace(userId, data.id))));
var updateWorkspaceFn_createServerFn_handler = createServerRpc({
	id: "0bad9bf42402a08885304ed32fde06809edd720f7dad243e9fbe7a14faba18b1",
	name: "updateWorkspaceFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => updateWorkspaceFn.__executeServer(opts));
var updateWorkspaceFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(updateWorkspaceFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => {
	const { id, ...patch } = data;
	return import("./platform.server-Bcfq571S.js").then((m) => m.updateWorkspace(userId, id, patch));
}));
var deleteWorkspaceFn_createServerFn_handler = createServerRpc({
	id: "dd08a60a1dc994a37a6c16d6f1dd34cce68f0b7debf88744c514f15e656bfaf2",
	name: "deleteWorkspaceFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => deleteWorkspaceFn.__executeServer(opts));
var deleteWorkspaceFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(deleteWorkspaceFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.deleteWorkspace(userId, data.id))));
var saveLayoutFn_createServerFn_handler = createServerRpc({
	id: "98fac3e035a14d2dc5dd141f84963dee91370758fd4037486d32ebd23bb21910",
	name: "saveLayoutFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => saveLayoutFn.__executeServer(opts));
var saveLayoutFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(saveLayoutFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.saveLayout(userId, data.workspaceId, data.layout))));
var loadLayoutFn_createServerFn_handler = createServerRpc({
	id: "d8856018aecddf8de955e8f008c76a4c7348448600255b04913b285b405dba37",
	name: "loadLayoutFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => loadLayoutFn.__executeServer(opts));
var loadLayoutFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(loadLayoutFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.loadLayout(userId, data.workspaceId))));
var listNotesFn_createServerFn_handler = createServerRpc({
	id: "0ba1f7b049d5ee36c6d016055e92be80081a0704f29972999c5cdce1a0254c62",
	name: "listNotesFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => listNotesFn.__executeServer(opts));
var listNotesFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(listNotesFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.listNotes(userId, data.workspaceId))));
var getNoteFn_createServerFn_handler = createServerRpc({
	id: "70d07eb8534f83ccccf5349214ce824fe151f7535fbeca3e0843de3379e1b944",
	name: "getNoteFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => getNoteFn.__executeServer(opts));
var getNoteFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(getNoteFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.getNote(userId, data.id))));
var createNoteFn_createServerFn_handler = createServerRpc({
	id: "15dca1ef20bb15ce53f5b3bac69a6d732d7bc8c39f54dc611a1d06f4c6409a8a",
	name: "createNoteFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => createNoteFn.__executeServer(opts));
var createNoteFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(noteCreateInput)).handler(createNoteFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.createNote(userId, data))));
var updateNoteFn_createServerFn_handler = createServerRpc({
	id: "cbf9457cf1b24c29f244a9778c10258cb3970e9769e1dd9fc86f77a061b0fdab",
	name: "updateNoteFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => updateNoteFn.__executeServer(opts));
var updateNoteFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(updateNoteFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => {
	const { id, ...patch } = data;
	return import("./platform.server-Bcfq571S.js").then((m) => m.updateNote(userId, id, patch));
}));
var deleteNoteFn_createServerFn_handler = createServerRpc({
	id: "94172cff9b81bfd89ff43c7983700f5cf6b1f27ae8769c9d0107561921d1f3a4",
	name: "deleteNoteFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => deleteNoteFn.__executeServer(opts));
var deleteNoteFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(deleteNoteFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.deleteNote(userId, data.id))));
var listTodosFn_createServerFn_handler = createServerRpc({
	id: "98a899f8ee42e49e421053b67f67e6fce5dfc0b323df20fed20cdee5ab9775ea",
	name: "listTodosFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => listTodosFn.__executeServer(opts));
var listTodosFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(listTodosFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.listTodos(userId, data.workspaceId))));
var createTodoFn_createServerFn_handler = createServerRpc({
	id: "e814b9c13856abcfd9f48e75ba286f704052113bfda0380b702de772584f09b2",
	name: "createTodoFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => createTodoFn.__executeServer(opts));
var createTodoFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createTodoFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.createTodo(userId, data))));
var updateTodoFn_createServerFn_handler = createServerRpc({
	id: "fd07432b5be49168d37a457954607c986a35f3424fa2130149bee4932783b7dc",
	name: "updateTodoFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => updateTodoFn.__executeServer(opts));
var updateTodoFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(updateTodoFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => {
	const { id, ...patch } = data;
	return import("./platform.server-Bcfq571S.js").then((m) => m.updateTodo(userId, id, patch));
}));
var deleteTodoFn_createServerFn_handler = createServerRpc({
	id: "ba9ce294e82edc3df1b0fd60d38e4b71fabbd70d787b28850bc482ec2cb24462",
	name: "deleteTodoFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => deleteTodoFn.__executeServer(opts));
var deleteTodoFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(deleteTodoFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.deleteTodo(userId, data.id))));
var listEventsFn_createServerFn_handler = createServerRpc({
	id: "c9825891200b90e9df8dad84cade8569999449f1038694a62c24178f73578d30",
	name: "listEventsFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => listEventsFn.__executeServer(opts));
var listEventsFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(listEventsFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.listEvents(userId, data.from, data.to))));
var createEventFn_createServerFn_handler = createServerRpc({
	id: "7fa742c81d4a3baecc4eb85d875d501e5a7535c123abc1accd302e42a77f335f",
	name: "createEventFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => createEventFn.__executeServer(opts));
var createEventFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createEventFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.createEvent(userId, data))));
var updateEventFn_createServerFn_handler = createServerRpc({
	id: "c96253ce4df8269edc98f484438e8866ea1a5cb180e903a9d394fd2405229198",
	name: "updateEventFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => updateEventFn.__executeServer(opts));
var updateEventFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(updateEventFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => {
	const { id, ...patch } = data;
	return import("./platform.server-Bcfq571S.js").then((m) => m.updateEvent(userId, id, patch));
}));
var deleteEventFn_createServerFn_handler = createServerRpc({
	id: "5bbb4a8ee10d3220d864a847d65116429df1364c2fd334417936f7a0c42bb91e",
	name: "deleteEventFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => deleteEventFn.__executeServer(opts));
var deleteEventFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(deleteEventFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.deleteEvent(userId, data.id))));
var listJobsFn_createServerFn_handler = createServerRpc({
	id: "f33efe5b726da919fd95af0f31a5803f3bd5b2e5d48578b73b5079813b47a626",
	name: "listJobsFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => listJobsFn.__executeServer(opts));
var listJobsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listJobsFn_createServerFn_handler, async ({ context }) => withUser(context, async (userId) => {
	const platform = await import("./platform.server-Bcfq571S.js");
	await platform.drainJobs(userId);
	return platform.listJobs(userId);
}));
var enqueueJobFn_createServerFn_handler = createServerRpc({
	id: "32302b888121703ca2002f1898c028fbbf2dca0e563abd0558271668e65acdfc",
	name: "enqueueJobFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => enqueueJobFn.__executeServer(opts));
var enqueueJobFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(enqueueJobFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.enqueueJob(userId, data))));
var cancelJobFn_createServerFn_handler = createServerRpc({
	id: "93f54aec3d69f95a27ff84ba7e8062976124ec3d735e219027d25b53c1b920e3",
	name: "cancelJobFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => cancelJobFn.__executeServer(opts));
var cancelJobFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(cancelJobFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.cancelJob(userId, data.id))));
var searchFn_createServerFn_handler = createServerRpc({
	id: "ba6bc675cf4334c0684166d1f9c44680c906500f23d6bf0e23bf5f02b9ab507e",
	name: "searchFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => searchFn.__executeServer(opts));
var searchFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(searchInput)).handler(searchFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.unifiedSearch(userId, data.query))));
var searchHistoryFn_createServerFn_handler = createServerRpc({
	id: "4d808bc3ac9cca9ce7ea4240d49f8f30c67611665d39044bf20f6ee4491b6759",
	name: "searchHistoryFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => searchHistoryFn.__executeServer(opts));
var searchHistoryFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(searchHistoryFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.searchHistory(userId))));
var exportBackupFn_createServerFn_handler = createServerRpc({
	id: "c7179fc95f267675189ee9b7ccc2f448d85fed83f1f32f61c89def3245e218e2",
	name: "exportBackupFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => exportBackupFn.__executeServer(opts));
var exportBackupFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(exportBackupFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.exportBackup(userId))));
var importBackupFn_createServerFn_handler = createServerRpc({
	id: "492ae9bdcdf0348de164814085b49449f8e71128fe436fd6b98e93c48c9f8557",
	name: "importBackupFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => importBackupFn.__executeServer(opts));
var importBackupFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(importBackupFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.importBackup(userId, data.backup, Boolean(data.overwrite)))));
var listAppsFn_createServerFn_handler = createServerRpc({
	id: "f322fa902dfb427fef79a9b8d6c17e38b70ecb414d580672ce4840b31471555a",
	name: "listAppsFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => listAppsFn.__executeServer(opts));
var listAppsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listAppsFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.listInstalledApps(userId))));
var setAppEnabledFn_createServerFn_handler = createServerRpc({
	id: "24241ae3c1e1423089a9cf7287f4b1ec498b98f0a95d42a5e6102f90e5c6907b",
	name: "setAppEnabledFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => setAppEnabledFn.__executeServer(opts));
var setAppEnabledFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(setAppEnabledFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.setAppEnabled(userId, data.appId, data.enabled))));
var activityFn_createServerFn_handler = createServerRpc({
	id: "bad2da0b4d528e0651680b1eb26066405fa7a31bb83bca2480c566fccdad27ff",
	name: "activityFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => activityFn.__executeServer(opts));
var activityFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(activityFn_createServerFn_handler, async ({ context }) => withUser(context, async (userId) => {
	const platform = await import("./platform.server-Bcfq571S.js");
	const vfs = await import("./vfs.server-GS5vnjiA.js");
	const [audit, recent, jobs] = await Promise.all([
		platform.listAudit(userId),
		vfs.listRecent(userId),
		platform.listJobs(userId)
	]);
	return {
		audit,
		recent,
		jobs
	};
}));
var memoriesFn_createServerFn_handler = createServerRpc({
	id: "2f510a3735bd1d1e21ab1439ab0c071fbcbadb05363922bce0a5101e6afb0d98",
	name: "memoriesFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => memoriesFn.__executeServer(opts));
var memoriesFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(memoriesFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.listMemories(userId))));
var addMemoryFn_createServerFn_handler = createServerRpc({
	id: "3034c1564a836a71ade0d3a48a2f630534409930f1fee7e43ca687ddc43d89ba",
	name: "addMemoryFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => addMemoryFn.__executeServer(opts));
var addMemoryFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(memoryInput)).handler(addMemoryFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.addMemory(userId, data.content))));
var deleteMemoryFn_createServerFn_handler = createServerRpc({
	id: "c099262b8c1fffaf2d057dc079fb917059f0d7eaf285cf96256a35d4c7e2833d",
	name: "deleteMemoryFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => deleteMemoryFn.__executeServer(opts));
var deleteMemoryFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(deleteMemoryFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.deleteMemory(userId, data.id))));
var clipboardListFn_createServerFn_handler = createServerRpc({
	id: "5218fc6add9a36403da1d3fd0c652230787a2641b0b4c34d0f41997d57cdeb2f",
	name: "clipboardListFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => clipboardListFn.__executeServer(opts));
var clipboardListFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(clipboardListFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.listClipboard(userId))));
var clipboardPushFn_createServerFn_handler = createServerRpc({
	id: "745a1a49a315c187c20c9b4e2a4c32c1fd9439926b474fc49b2103caddfe515b",
	name: "clipboardPushFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => clipboardPushFn.__executeServer(opts));
var clipboardPushFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(clipboardPushInput)).handler(clipboardPushFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.clipboardPush(userId, data.text))));
var clipboardClearFn_createServerFn_handler = createServerRpc({
	id: "4406efb4ae4f7d11aa89efff3c97fa74f3b2b9296d3de851770669eb2735aafc",
	name: "clipboardClearFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => clipboardClearFn.__executeServer(opts));
var clipboardClearFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(clipboardClearFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.clearClipboard(userId))));
var runShellFn_createServerFn_handler = createServerRpc({
	id: "5cb235602ebaa9f93db5f48707e33da4262922c4d12ab58bab08afc715ccf0a6",
	name: "runShellFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => runShellFn.__executeServer(opts));
var runShellFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(shellInput)).handler(runShellFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./shell.server-CwCYWCM5.js").then((m) => m.runShell(userId, data.command, data.cwd))));
var aiChatFn_createServerFn_handler = createServerRpc({
	id: "44658924d105911e636df5d99467ed08dd21535e3d848268b822ce964429cddb",
	name: "aiChatFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => aiChatFn.__executeServer(opts));
var aiChatFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(aiChatInput)).handler(aiChatFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./ai.server-CjKJIz3v.js").then((m) => m.chat(userId, data))));
var aiConfirmFn_createServerFn_handler = createServerRpc({
	id: "e34b7cc1ac4ef385f1444c6b49e51bbf6c33857b65c5efb35b58ca887cd4eb26",
	name: "aiConfirmFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => aiConfirmFn.__executeServer(opts));
var aiConfirmFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(aiConfirmInput)).handler(aiConfirmFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./ai.server-CjKJIz3v.js").then((m) => m.confirmInvocation(userId, data.invocationId, data.allow))));
var aiConversationsFn_createServerFn_handler = createServerRpc({
	id: "4d2dc32d22f570dbccfaed9e6aca2793ada5267392e2d1cc95462b63af1572a0",
	name: "aiConversationsFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => aiConversationsFn.__executeServer(opts));
var aiConversationsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(aiConversationsFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./ai.server-CjKJIz3v.js").then((m) => m.listConversations(userId))));
var aiConversationFn_createServerFn_handler = createServerRpc({
	id: "b42985c503bc86f69df80c220270c18b4a8d32f85d5366f28fd300ce598b8f26",
	name: "aiConversationFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => aiConversationFn.__executeServer(opts));
var aiConversationFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(aiConversationFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./ai.server-CjKJIz3v.js").then((m) => m.getConversation(userId, data.id))));
var aiDeleteConvFn_createServerFn_handler = createServerRpc({
	id: "6c8646bf279f660d09950bef53ac5e7c4418f127591882d7864a4da76f5625ad",
	name: "aiDeleteConvFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => aiDeleteConvFn.__executeServer(opts));
var aiDeleteConvFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(aiDeleteConvFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./ai.server-CjKJIz3v.js").then((m) => m.deleteConversation(userId, data.id))));
var aiStatusFn_createServerFn_handler = createServerRpc({
	id: "e3d7984a0b578b1d5aba4aa1670c5adcc252faa865b4476887b8e76e3c7afbc6",
	name: "aiStatusFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => aiStatusFn.__executeServer(opts));
var aiStatusFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(aiStatusFn_createServerFn_handler, async ({ context }) => {
	const { aiStatus } = await import("./ai.server-CjKJIz3v.js");
	return aiStatus(context.userId);
});
var healthFn_createServerFn_handler = createServerRpc({
	id: "f09710bda02b59b5f2ebfc7cc61067a3c66335e3054245c750915daa007482e5",
	name: "healthFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => healthFn.__executeServer(opts));
var healthFn = createServerFn({ method: "GET" }).handler(healthFn_createServerFn_handler, async () => {
	const { systemHealth } = await import("./platform.server-Bcfq571S.js");
	return systemHealth();
});
var bulkTrashFn_createServerFn_handler = createServerRpc({
	id: "b8705d997492b5d4005165024973e2e55b2e98cd8a3d8564d38f5cf3e09f1900",
	name: "bulkTrashFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => bulkTrashFn.__executeServer(opts));
var bulkTrashFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(bulkPathsInput)).handler(bulkTrashFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs-extra.server-BpLjW_mZ.js").then((m) => m.bulkTrash(userId, data.paths))));
var bulkRestoreFn_createServerFn_handler = createServerRpc({
	id: "50823c0b3c5af20d44b4c51c34bc71c9d3b480b0959d803823b96efe65e82112",
	name: "bulkRestoreFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => bulkRestoreFn.__executeServer(opts));
var bulkRestoreFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(bulkPathsInput)).handler(bulkRestoreFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs-extra.server-BpLjW_mZ.js").then((m) => m.bulkRestore(userId, data.paths))));
var bulkMoveFn_createServerFn_handler = createServerRpc({
	id: "7637d9019fcd5a90c97446afc89773894419afc16aa7124cc74a57da91350dab",
	name: "bulkMoveFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => bulkMoveFn.__executeServer(opts));
var bulkMoveFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(bulkMoveInput)).handler(bulkMoveFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs-extra.server-BpLjW_mZ.js").then((m) => m.bulkMove(userId, data.paths, data.destination, data.onConflict || "rename"))));
var bulkCopyFn_createServerFn_handler = createServerRpc({
	id: "4c54a55074d57a7e64b64b03cac628712d65cfb512e902e815b35c2cfd8ed122",
	name: "bulkCopyFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => bulkCopyFn.__executeServer(opts));
var bulkCopyFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(bulkMoveInput)).handler(bulkCopyFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs-extra.server-BpLjW_mZ.js").then((m) => m.bulkCopy(userId, data.paths, data.destination, data.onConflict || "rename"))));
var createShareFn_createServerFn_handler = createServerRpc({
	id: "006ea1f627caadb90a3095bd7dc2e704aecba778db45b5dc7c856d4f7bcf07e2",
	name: "createShareFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => createShareFn.__executeServer(opts));
var createShareFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(createShareInput)).handler(createShareFn_createServerFn_handler, async ({ context, data }) => withUser(context, async (userId) => {
	const extra = await import("./vfs-extra.server-BpLjW_mZ.js");
	const platform = await import("./platform.server-Bcfq571S.js");
	const share = await extra.createShare(userId, data.path, {
		title: data.title,
		expiresAt: data.expiresAt
	});
	await platform.audit(userId, "share.create", "file", share.id, { path: data.path });
	return share;
}));
var listSharesFn_createServerFn_handler = createServerRpc({
	id: "304edeb0c4218c7d51947e9b966a06c768b7eb1b60f070e386e92598c711bba4",
	name: "listSharesFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => listSharesFn.__executeServer(opts));
var listSharesFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listSharesFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./vfs-extra.server-BpLjW_mZ.js").then((m) => m.listShares(userId))));
var revokeShareFn_createServerFn_handler = createServerRpc({
	id: "4cdfe3c1c99c1ab81e0b68416807fe1c28be5b2789050fee4b7347f02b75b3b4",
	name: "revokeShareFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => revokeShareFn.__executeServer(opts));
var revokeShareFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(revokeShareFn_createServerFn_handler, async ({ context, data }) => withUser(context, async (userId) => {
	const extra = await import("./vfs-extra.server-BpLjW_mZ.js");
	const platform = await import("./platform.server-Bcfq571S.js");
	const out = await extra.revokeShare(userId, data.id);
	await platform.audit(userId, "share.revoke", "file", data.id);
	return out;
}));
var resolveShareFn_createServerFn_handler = createServerRpc({
	id: "43ad8b6c036e4da3cb25608c309e0cf1043a8538558498dd5549f6bf1cf3df2b",
	name: "resolveShareFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => resolveShareFn.__executeServer(opts));
var resolveShareFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(resolveShareInput)).handler(resolveShareFn_createServerFn_handler, async ({ context, data }) => withUser(context, async (userId) => {
	const extra = await import("./vfs-extra.server-BpLjW_mZ.js");
	const platform = await import("./platform.server-Bcfq571S.js");
	const out = await extra.resolveShare(userId, data.token);
	await platform.audit(userId, "share.access", "file", out.grant.id, { path: out.grant.path });
	return out;
}));
var listCommentsFn_createServerFn_handler = createServerRpc({
	id: "b240aa3e1fea5ae38aaa7a7526123052ad32dcf663cdc230d891ebedfa31da39",
	name: "listCommentsFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => listCommentsFn.__executeServer(opts));
var listCommentsFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(pathInput)).handler(listCommentsFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs-extra.server-BpLjW_mZ.js").then((m) => m.listComments(userId, data.path))));
var addCommentFn_createServerFn_handler = createServerRpc({
	id: "17104de94ad4920c4eba3019eb5ba6d3a2ddf87372d045d86542fee261f988dc",
	name: "addCommentFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => addCommentFn.__executeServer(opts));
var addCommentFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(addCommentInput)).handler(addCommentFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs-extra.server-BpLjW_mZ.js").then((m) => m.addComment(userId, data.path, data.body))));
var deleteCommentFn_createServerFn_handler = createServerRpc({
	id: "9a44b870790f6e838b72316f9b641034f7218d4cf3ee4f17cc387bba5174abef",
	name: "deleteCommentFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => deleteCommentFn.__executeServer(opts));
var deleteCommentFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(deleteCommentFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs-extra.server-BpLjW_mZ.js").then((m) => m.deleteComment(userId, data.id))));
var setTagsFn_createServerFn_handler = createServerRpc({
	id: "19cd095c7244587d4d92d378b729a060eac172f10aff9d57e185ad247b4149ab",
	name: "setTagsFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => setTagsFn.__executeServer(opts));
var setTagsFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(tagsInput)).handler(setTagsFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs-extra.server-BpLjW_mZ.js").then((m) => m.setTags(userId, data.path, data.tags))));
var listTagsFn_createServerFn_handler = createServerRpc({
	id: "8e40a0ceb7fb85a6632abf85bed043673847aeebea61e23af80f6de531252994",
	name: "listTagsFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => listTagsFn.__executeServer(opts));
var listTagsFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(listTagsFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs-extra.server-BpLjW_mZ.js").then((m) => m.listTags(userId, data.path))));
var filesByTagFn_createServerFn_handler = createServerRpc({
	id: "4e4339d7f211b76d70ceea34ee237314273717f5aeac01bdc973a17d5fc2ae04",
	name: "filesByTagFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => filesByTagFn.__executeServer(opts));
var filesByTagFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(filesByTagFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs-extra.server-BpLjW_mZ.js").then((m) => m.filesByTag(userId, data.tag))));
var thumbnailFn_createServerFn_handler = createServerRpc({
	id: "39ebfb92453cc8ec630dc84a45e378f1a85b40db88fd28f46e88bbe5e693c286",
	name: "thumbnailFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => thumbnailFn.__executeServer(opts));
var thumbnailFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(pathInput)).handler(thumbnailFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs-extra.server-BpLjW_mZ.js").then((m) => m.thumbnailFor(userId, data.path))));
var zipCreateFn_createServerFn_handler = createServerRpc({
	id: "d23334562d36aed99ce643495902c7e5f0ef194c6a4a8370971daf5fbf4af2ed",
	name: "zipCreateFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => zipCreateFn.__executeServer(opts));
var zipCreateFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(zipCreateInput)).handler(zipCreateFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.enqueueJob(userId, {
	type: "zip_create",
	title: `ZIP ${data.name || "archive"}`,
	payload: {
		paths: data.paths,
		dest: data.dest || "/Home/Documents",
		name: data.name || "archive.zip"
	}
}))));
var zipExtractFn_createServerFn_handler = createServerRpc({
	id: "dd160b61bdf5834e03820dda63145a38740b61087a70cb3fff998fbcd2ac6e6c",
	name: "zipExtractFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => zipExtractFn.__executeServer(opts));
var zipExtractFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(zipExtractInput)).handler(zipExtractFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform.server-Bcfq571S.js").then((m) => m.enqueueJob(userId, {
	type: "zip_extract",
	title: `Extract ${data.path}`,
	payload: {
		path: data.path,
		dest: data.dest || "/Home/Downloads"
	}
}))));
var noteFoldersFn_createServerFn_handler = createServerRpc({
	id: "93947072206923137b3798eb77b4fcd17b9f911a5ccec7c57dcb82626482ff0c",
	name: "noteFoldersFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => noteFoldersFn.__executeServer(opts));
var noteFoldersFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(noteFoldersFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./platform-extra.server-DgjZyaw1.js").then((m) => m.listNoteFolders(userId))));
var createNoteFolderFn_createServerFn_handler = createServerRpc({
	id: "aaa1a7bce594fa2c8593b27f07e083be13d1c1c935e026bb996f22ec9a5b6a68",
	name: "createNoteFolderFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => createNoteFolderFn.__executeServer(opts));
var createNoteFolderFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createNoteFolderFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform-extra.server-DgjZyaw1.js").then((m) => m.createNoteFolder(userId, data.name, data.parentId))));
var deleteNoteFolderFn_createServerFn_handler = createServerRpc({
	id: "2210b30cba35ab76cc14ba16d60267f6b26892a774c342b4611caec2a9e28926",
	name: "deleteNoteFolderFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => deleteNoteFolderFn.__executeServer(opts));
var deleteNoteFolderFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(deleteNoteFolderFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform-extra.server-DgjZyaw1.js").then((m) => m.deleteNoteFolder(userId, data.id))));
var moveNoteFn_createServerFn_handler = createServerRpc({
	id: "45c0d64086a43a23b66e1f00e9ae0bf29b61ea73b6cd592f30da0d104d8a3910",
	name: "moveNoteFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => moveNoteFn.__executeServer(opts));
var moveNoteFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(moveNoteFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform-extra.server-DgjZyaw1.js").then((m) => m.moveNoteToFolder(userId, data.id, data.folderId))));
var noteLinksFn_createServerFn_handler = createServerRpc({
	id: "89765c5d64108b79f917f6c9cecc9a0c5f269329cde61e58ccb5b391ef27e894",
	name: "noteLinksFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => noteLinksFn.__executeServer(opts));
var noteLinksFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(noteLinksFn_createServerFn_handler, async ({ context, data }) => withUser(context, async (userId) => {
	const extra = await import("./platform-extra.server-DgjZyaw1.js");
	const [backlinks, outgoing] = await Promise.all([extra.noteBacklinks(userId, data.id), extra.noteOutgoingLinks(userId, data.id)]);
	return {
		backlinks,
		outgoing
	};
}));
var exportNoteFn_createServerFn_handler = createServerRpc({
	id: "a152fcbd752566916618553b650dbc88c02e04edfd9230be90d73cad50f84f99",
	name: "exportNoteFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => exportNoteFn.__executeServer(opts));
var exportNoteFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(exportNoteFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform-extra.server-DgjZyaw1.js").then((m) => m.exportNoteMarkdown(userId, data.id))));
var sessionsFn_createServerFn_handler = createServerRpc({
	id: "6fc4062cb6bb61779adc70d8191edf6570e9f19d30e7498ffdf6bea42a4963a4",
	name: "sessionsFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => sessionsFn.__executeServer(opts));
var sessionsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(sessionsFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./platform-extra.server-DgjZyaw1.js").then((m) => m.listSessions(userId))));
var revokeSessionFn_createServerFn_handler = createServerRpc({
	id: "5db4f990fe8343c6e5a0b3e8689a5712cb3dbe11f194a0ac03af76a8f0cd4a6e",
	name: "revokeSessionFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => revokeSessionFn.__executeServer(opts));
var revokeSessionFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(revokeSessionFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform-extra.server-DgjZyaw1.js").then((m) => m.revokeSession(userId, data.id))));
var deleteAccountFn_createServerFn_handler = createServerRpc({
	id: "9b480e8452b66d50d9001a5fe15dfb099063aeeabec95eeb5a31d07d59fee436",
	name: "deleteAccountFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => deleteAccountFn.__executeServer(opts));
var deleteAccountFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(deleteAccountInput)).handler(deleteAccountFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform-extra.server-DgjZyaw1.js").then((m) => m.deleteAccount(userId, data.confirm))));
var saveDesktopFn_createServerFn_handler = createServerRpc({
	id: "4656bfd91b4b61f07b08e5850b66b5bf7b8a57a7ba68affe92d5af85b28af328",
	name: "saveDesktopFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => saveDesktopFn.__executeServer(opts));
var saveDesktopFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(saveDesktopFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => {
	const { workspaceId, ...payload } = data;
	return import("./platform-extra.server-DgjZyaw1.js").then((m) => m.saveDesktopLayout(userId, workspaceId, payload));
}));
var loadDesktopFn_createServerFn_handler = createServerRpc({
	id: "7fb84fc3b60c142cfd4ee2841f986a5f4bc6e5a40ae1787d0a99254a22302ea8",
	name: "loadDesktopFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => loadDesktopFn.__executeServer(opts));
var loadDesktopFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(loadDesktopFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform-extra.server-DgjZyaw1.js").then((m) => m.loadDesktopLayout(userId, data.workspaceId))));
var applyMutationFn_createServerFn_handler = createServerRpc({
	id: "ffcd16b9b2bf7e3007d7a451bbca1932ffb5593e9b0834337c7cad13fbbe94e7",
	name: "applyMutationFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => applyMutationFn.__executeServer(opts));
var applyMutationFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(applyMutationFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform-extra.server-DgjZyaw1.js").then((m) => m.applyMutation(userId, data))));
var completeRecurringFn_createServerFn_handler = createServerRpc({
	id: "01a54a788276f6a152a3ebd4a3897e2ea111f1bf13220fcb67fd8da359157bb4",
	name: "completeRecurringFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => completeRecurringFn.__executeServer(opts));
var completeRecurringFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(completeRecurringFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform-extra.server-DgjZyaw1.js").then((m) => m.completeRecurringTodo(userId, data.id))));
var filterTodosFn_createServerFn_handler = createServerRpc({
	id: "a96b05c0afecc2e27592e140280a3e86cc830e09cf197cda339eec2e98096403",
	name: "filterTodosFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => filterTodosFn.__executeServer(opts));
var filterTodosFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(filterTodosFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform-extra.server-DgjZyaw1.js").then((m) => m.filterTodos(userId, data))));
var listEventsExpandedFn_createServerFn_handler = createServerRpc({
	id: "0f0082af95afad13dfd32dc64af419f092c0a9b0c57266a81550462c287e9212",
	name: "listEventsExpandedFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => listEventsExpandedFn.__executeServer(opts));
var listEventsExpandedFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(listEventsExpandedFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform-extra.server-DgjZyaw1.js").then((m) => m.expandEventRange(userId, data.from, data.to))));
var clearSearchHistoryFn_createServerFn_handler = createServerRpc({
	id: "d4606826af6d2c038c1328f44c67afcc02024c77a949ab45dcc095749c4f79d5",
	name: "clearSearchHistoryFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => clearSearchHistoryFn.__executeServer(opts));
var clearSearchHistoryFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(clearSearchHistoryFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./platform-extra.server-DgjZyaw1.js").then((m) => m.clearSearchHistory(userId))));
var aiUpdateConvFn_createServerFn_handler = createServerRpc({
	id: "070e1e5e6a9874da8f2f780f73997bf366aa6976c46ff2c689f308bcb1d0b339",
	name: "aiUpdateConvFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => aiUpdateConvFn.__executeServer(opts));
var aiUpdateConvFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(aiUpdateConvFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => {
	const { id, ...patch } = data;
	return import("./platform-extra.server-DgjZyaw1.js").then((m) => m.updateConversation(userId, id, patch));
}));
var shortcutsFn_createServerFn_handler = createServerRpc({
	id: "b6dd2a04872d40b9c7b6ba8fa946b140ac766a7354877fc296d26c3f50de1932",
	name: "shortcutsFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => shortcutsFn.__executeServer(opts));
var shortcutsFn = createServerFn({ method: "GET" }).handler(shortcutsFn_createServerFn_handler, async () => {
	const { SHORTCUTS } = await import("./shortcuts-Bllp6yHh.js").then((n) => n.i);
	return SHORTCUTS;
});
var bulkDeleteFn_createServerFn_handler = createServerRpc({
	id: "6ccfcd67bd473f68dc1fb996386160b5ea4f7b91972c3562927b6e095760c623",
	name: "bulkDeleteFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => bulkDeleteFn.__executeServer(opts));
var bulkDeleteFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(bulkPathsInput)).handler(bulkDeleteFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs-extra.server-BpLjW_mZ.js").then((m) => m.bulkDelete(userId, data.paths))));
var bulkTagFn_createServerFn_handler = createServerRpc({
	id: "38304611a2adeb066263818ed26a6a23310d1ec90a181d9e18cdcc85a6496baa",
	name: "bulkTagFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => bulkTagFn.__executeServer(opts));
var bulkTagFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(bulkTagInput)).handler(bulkTagFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs-extra.server-BpLjW_mZ.js").then((m) => m.bulkTag(userId, data.paths, data.tags))));
var zipListFn_createServerFn_handler = createServerRpc({
	id: "cbd886868c716b356adcdbf1d4246d71d3f42d3ec1ed36c40c4284b739974bff",
	name: "zipListFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => zipListFn.__executeServer(opts));
var zipListFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(pathInput)).handler(zipListFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./vfs-extra.server-BpLjW_mZ.js").then((m) => m.listZipEntries(userId, data.path))));
var notificationActionFn_createServerFn_handler = createServerRpc({
	id: "20500a3b54d126f19746352b5a8e70980a1cb31550112d154d1183b4ec42829f",
	name: "notificationActionFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => notificationActionFn.__executeServer(opts));
var notificationActionFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(notificationActionFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform-extra.server-DgjZyaw1.js").then((m) => m.notificationAction(userId, data.id, data.action))));
var updateMemoryFn_createServerFn_handler = createServerRpc({
	id: "c89d37f14c878cbf39e90c26dd2454d7dce91973a101e932b9fd0912db726c90",
	name: "updateMemoryFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => updateMemoryFn.__executeServer(opts));
var updateMemoryFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(updateMemoryFn_createServerFn_handler, async ({ context, data }) => withUser(context, (userId) => import("./platform-extra.server-DgjZyaw1.js").then((m) => m.updateMemory(userId, data.id, data.content))));
var pendingMutationsFn_createServerFn_handler = createServerRpc({
	id: "c465b241f95d65cbeb35b9534b76e0b802ea2515cabbdbeda9c3dddbfd239005",
	name: "pendingMutationsFn",
	filename: "src/lib/trosmos/api.ts"
}, (opts) => pendingMutationsFn.__executeServer(opts));
var pendingMutationsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(pendingMutationsFn_createServerFn_handler, async ({ context }) => withUser(context, (userId) => import("./platform-extra.server-DgjZyaw1.js").then((m) => m.listPendingMutations(userId))));
export { activityFn_createServerFn_handler, addCommentFn_createServerFn_handler, addMemoryFn_createServerFn_handler, aiChatFn_createServerFn_handler, aiConfirmFn_createServerFn_handler, aiConversationFn_createServerFn_handler, aiConversationsFn_createServerFn_handler, aiDeleteConvFn_createServerFn_handler, aiStatusFn_createServerFn_handler, aiUpdateConvFn_createServerFn_handler, applyMutationFn_createServerFn_handler, bootOs_createServerFn_handler, bulkCopyFn_createServerFn_handler, bulkDeleteFn_createServerFn_handler, bulkMoveFn_createServerFn_handler, bulkRestoreFn_createServerFn_handler, bulkTagFn_createServerFn_handler, bulkTrashFn_createServerFn_handler, cancelJobFn_createServerFn_handler, clearSearchHistoryFn_createServerFn_handler, clipboardClearFn_createServerFn_handler, clipboardListFn_createServerFn_handler, clipboardPushFn_createServerFn_handler, completeRecurringFn_createServerFn_handler, copyFn_createServerFn_handler, createEventFn_createServerFn_handler, createFileFn_createServerFn_handler, createFolderFn_createServerFn_handler, createNoteFn_createServerFn_handler, createNoteFolderFn_createServerFn_handler, createShareFn_createServerFn_handler, createTodoFn_createServerFn_handler, createWorkspaceFn_createServerFn_handler, deleteAccountFn_createServerFn_handler, deleteCommentFn_createServerFn_handler, deleteEventFn_createServerFn_handler, deleteMemoryFn_createServerFn_handler, deleteNoteFn_createServerFn_handler, deleteNoteFolderFn_createServerFn_handler, deleteTodoFn_createServerFn_handler, deleteWorkspaceFn_createServerFn_handler, dismissNotifFn_createServerFn_handler, emptyTrashFn_createServerFn_handler, enqueueJobFn_createServerFn_handler, exportBackupFn_createServerFn_handler, exportNoteFn_createServerFn_handler, favoriteFn_createServerFn_handler, filesByTagFn_createServerFn_handler, filterTodosFn_createServerFn_handler, getNoteFn_createServerFn_handler, getSettingsFn_createServerFn_handler, healthFn_createServerFn_handler, importBackupFn_createServerFn_handler, listAppsFn_createServerFn_handler, listCommentsFn_createServerFn_handler, listDirFn_createServerFn_handler, listEventsExpandedFn_createServerFn_handler, listEventsFn_createServerFn_handler, listFavoritesFn_createServerFn_handler, listJobsFn_createServerFn_handler, listNotesFn_createServerFn_handler, listNotificationsFn_createServerFn_handler, listSharesFn_createServerFn_handler, listTagsFn_createServerFn_handler, listTodosFn_createServerFn_handler, listTrashFn_createServerFn_handler, loadDesktopFn_createServerFn_handler, loadLayoutFn_createServerFn_handler, markNotifFn_createServerFn_handler, memoriesFn_createServerFn_handler, moveFn_createServerFn_handler, moveNoteFn_createServerFn_handler, noteFoldersFn_createServerFn_handler, noteLinksFn_createServerFn_handler, notificationActionFn_createServerFn_handler, pendingMutationsFn_createServerFn_handler, readFileFn_createServerFn_handler, recentFn_createServerFn_handler, removeFn_createServerFn_handler, renameFn_createServerFn_handler, resolveShareFn_createServerFn_handler, restoreFn_createServerFn_handler, restoreVersionFn_createServerFn_handler, revokeSessionFn_createServerFn_handler, revokeShareFn_createServerFn_handler, runShellFn_createServerFn_handler, saveDesktopFn_createServerFn_handler, saveLayoutFn_createServerFn_handler, searchFilesFn_createServerFn_handler, searchFn_createServerFn_handler, searchHistoryFn_createServerFn_handler, sessionsFn_createServerFn_handler, setAppEnabledFn_createServerFn_handler, setSettingsFn_createServerFn_handler, setTagsFn_createServerFn_handler, shortcutsFn_createServerFn_handler, statsFn_createServerFn_handler, switchWorkspaceFn_createServerFn_handler, thumbnailFn_createServerFn_handler, trashFn_createServerFn_handler, treeFn_createServerFn_handler, updateEventFn_createServerFn_handler, updateMemoryFn_createServerFn_handler, updateNoteFn_createServerFn_handler, updateProfileFn_createServerFn_handler, updateTodoFn_createServerFn_handler, updateWorkspaceFn_createServerFn_handler, versionsFn_createServerFn_handler, workspacesFn_createServerFn_handler, writeFileFn_createServerFn_handler, zipCreateFn_createServerFn_handler, zipExtractFn_createServerFn_handler, zipListFn_createServerFn_handler };

//# sourceMappingURL=api-D0HUGueE.js.map