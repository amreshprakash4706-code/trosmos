import { a as getServerFnById, i as TSS_SERVER_FUNCTION, r as createServerFn } from "../server.js";
import { A as zipExtractInput, C as searchInput, D as validated, E as tagsInput, N as authMiddleware, O as writeFileInput, S as restoreVersionInput, T as shellInput, _ as noteCreateInput, a as bulkPathsInput, b as renameInput, c as copyInput, d as createShareInput, f as deleteAccountInput, g as moveInput, h as memoryInput, i as bulkMoveInput, k as zipCreateInput, l as createFileInput, m as listDirInput, n as aiChatInput, o as bulkTagInput, p as idInput, r as aiConfirmInput, s as clipboardPushInput, t as addCommentInput, u as createFolderInput, v as pathInput, w as settingsInput, x as resolveShareInput, y as profileInput } from "./schemas-CsL6X48p.js";
import { a as OS_VERSION } from "./core-HvINOM8n.js";
import { n as Wallpaper, o as useCurrentUserState, r as TrosmosMark, t as LockScreen } from "./LockScreen-ByhDl-1v.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// node_modules/@tanstack/start-server-core/dist/esm/createSsrRpc.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
// src/lib/trosmos/api.ts
/** Narrow a server-fn JSON payload to a concrete client type. */
function decode(value, fallback) {
	if ((value === null || value === void 0) && fallback !== void 0) return fallback;
	return value;
}
/** Coerce any server response (incl. the HTML `index.html` a static SPA serves for `/_server` routes) to an array. */
function asArray(value) {
	return Array.isArray(value) ? value : [];
}
/**
* Fetch an array from a server function. In static SPA mode the server doesn't
* exist, so return the local fallback instead of hitting the network and
* receiving `index.html`. Outside static SPA mode the error propagates so the
* caller's own try/catch can surface it.
*/
async function safeArray(fn, fallback = []) {
	return asArray(await fn());
}
var bootOs = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("2b037d53f43b857635066351cac76ff6b65e9b6222d11081223f2a6901782ac0"));
var listDirFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(listDirInput)).handler(createSsrRpc("4f7dfe475519a898268accbd095b4fc53ba3d4ae2e061633cdafefcc4b31a25e"));
var readFileFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(pathInput)).handler(createSsrRpc("df0f3460bd04f0d6863c0450bd43bef510c5ff48672727d0dab41a2d6438863c"));
var createFolderFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(createFolderInput)).handler(createSsrRpc("dd8ac55468bf7e53a76edbd6ae0b81e225589e156f700ad7a397b892fecd3581"));
var createFileFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(createFileInput)).handler(createSsrRpc("2da7c637c8ba11a472666a758ee443a55a1ed9a3cbdb70ec900a1d56ee2bdb19"));
var writeFileFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(writeFileInput)).handler(createSsrRpc("f89353919c66088a92424a18d37af7bd826531a546adedd68a2c1ed09a0310c1"));
var renameFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(renameInput)).handler(createSsrRpc("dc7dd907b9716ec717e42a47a1da14d6d4803b2011acd15463d4d88e45ca35c2"));
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(moveInput)).handler(createSsrRpc("1952705e821b19ae0de48055dfcd20bc0ed9a37a80e1cc693a502fa171bbc435"));
var copyFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(copyInput)).handler(createSsrRpc("a95ad243b561867f9076d336e3f321b30c7ec6cd362fd5d1e6406dcde83a5b17"));
var trashFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(pathInput)).handler(createSsrRpc("baf7a83e2126ac20cf971cd32fd603eee63432fd0024bc3b7a9d344b32c0458d"));
var restoreFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(pathInput)).handler(createSsrRpc("13a789788eb74e6a9936a4cf6c746e7aed2c66669dc20620aeb9a430a34cf1a1"));
var removeFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(pathInput)).handler(createSsrRpc("77fb417bd2f9fc8d724283bcbd7b15b31cb89dee9101b6ce65b62d29a3910bf1"));
var listTrashFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("d15bd4a26ecb06802f528604241d39569e84474563d4f63197c246ab17245f64"));
var emptyTrashFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("c0b808ba6333adae97449d93b78852d2a7c90b7b756860325cf5392db9e56695"));
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(searchInput)).handler(createSsrRpc("a4175a176774ea3b497074b7475d61362b28a277070b8ee9111e847d028904fc"));
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(createSsrRpc("2bb3ef14a3808ec9c7674d082f76e29fed86f05985255405ccace5f8d9833c5d"));
var statsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("d4fd65b48dbd4b5cb41a2a4ec11ef4fdcb2f130153ee59778a510af9d4216032"));
var versionsFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(pathInput)).handler(createSsrRpc("46dcaa289d5bfe799e540566b92f84e7e136908aa2fe1d19a37a6ba437654410"));
var restoreVersionFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(restoreVersionInput)).handler(createSsrRpc("ac75ebe15ed6aded979cb49a630ee916565ff8fe5f60254dcc7246a3af44de9b"));
var favoriteFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("f55eab66d3b5ca10b643f488cecc2172f476185db4b6e0c9757bf7e43e8cd384"));
var listFavoritesFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("2fe689c76ae92c16697b9d28e599d20eab14da9ad5c7dd1e62f5eb7daa317c2e"));
var recentFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("0abf8ddec01b35d5b4639d6f2b0e51d1ce62d59f1cb01b37ff5a54d17a40bfa1"));
var getSettingsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("5d9834a115d138dfdbe2c157388aa46fe1304bee9f683ec2bdc818f546e067ad"));
var setSettingsFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(settingsInput)).handler(createSsrRpc("2e2496372d6285b637ec070ec3241e09baed216235ad7451c8d01442ec21e8d9"));
var updateProfileFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(profileInput)).handler(createSsrRpc("5b2019cc892ef28dc84553a072b2c86e1829e218eb6db7bd62816825985f074d"));
var listNotificationsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("dab03e0436e898a648afcb0bc7c251d46f0d5397df84e3ec0fd6a4cbd2dc29fc"));
var markNotifFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(createSsrRpc("fb5fcdfa4a1f92b654c1e0df91732e226b2c056558843617ad7c944769ca153f"));
var dismissNotifFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("272829453228f33ee891e491f8d5911e825833dbf2640ee9018ad30d0756b837"));
var workspacesFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("7547ea98d650ede1e4acdc8cf529bd68db6c92c7d6d94043f945861f1a5540d7"));
var createWorkspaceFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("294907340674902b8fb70d01387722ce568638758d10d047fa718f317c7d826c"));
var switchWorkspaceFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("bb98072c6c3e6da4d33745e3a3a66e2df0d7d10137526b21cd9f79c8c9f9315b"));
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("0bad9bf42402a08885304ed32fde06809edd720f7dad243e9fbe7a14faba18b1"));
var deleteWorkspaceFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("dd08a60a1dc994a37a6c16d6f1dd34cce68f0b7debf88744c514f15e656bfaf2"));
var saveLayoutFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("98fac3e035a14d2dc5dd141f84963dee91370758fd4037486d32ebd23bb21910"));
var loadLayoutFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("d8856018aecddf8de955e8f008c76a4c7348448600255b04913b285b405dba37"));
var listNotesFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(createSsrRpc("0ba1f7b049d5ee36c6d016055e92be80081a0704f29972999c5cdce1a0254c62"));
var getNoteFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("70d07eb8534f83ccccf5349214ce824fe151f7535fbeca3e0843de3379e1b944"));
var createNoteFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(noteCreateInput)).handler(createSsrRpc("15dca1ef20bb15ce53f5b3bac69a6d732d7bc8c39f54dc611a1d06f4c6409a8a"));
var updateNoteFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("cbf9457cf1b24c29f244a9778c10258cb3970e9769e1dd9fc86f77a061b0fdab"));
var deleteNoteFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("94172cff9b81bfd89ff43c7983700f5cf6b1f27ae8769c9d0107561921d1f3a4"));
var listTodosFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(createSsrRpc("98a899f8ee42e49e421053b67f67e6fce5dfc0b323df20fed20cdee5ab9775ea"));
var createTodoFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("e814b9c13856abcfd9f48e75ba286f704052113bfda0380b702de772584f09b2"));
var updateTodoFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("fd07432b5be49168d37a457954607c986a35f3424fa2130149bee4932783b7dc"));
var deleteTodoFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("ba9ce294e82edc3df1b0fd60d38e4b71fabbd70d787b28850bc482ec2cb24462"));
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("c9825891200b90e9df8dad84cade8569999449f1038694a62c24178f73578d30"));
var createEventFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("7fa742c81d4a3baecc4eb85d875d501e5a7535c123abc1accd302e42a77f335f"));
var updateEventFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("c96253ce4df8269edc98f484438e8866ea1a5cb180e903a9d394fd2405229198"));
var deleteEventFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("5bbb4a8ee10d3220d864a847d65116429df1364c2fd334417936f7a0c42bb91e"));
var listJobsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("f33efe5b726da919fd95af0f31a5803f3bd5b2e5d48578b73b5079813b47a626"));
var enqueueJobFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("32302b888121703ca2002f1898c028fbbf2dca0e563abd0558271668e65acdfc"));
var cancelJobFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("93f54aec3d69f95a27ff84ba7e8062976124ec3d735e219027d25b53c1b920e3"));
var searchFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(searchInput)).handler(createSsrRpc("ba6bc675cf4334c0684166d1f9c44680c906500f23d6bf0e23bf5f02b9ab507e"));
var searchHistoryFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("4d808bc3ac9cca9ce7ea4240d49f8f30c67611665d39044bf20f6ee4491b6759"));
var exportBackupFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("c7179fc95f267675189ee9b7ccc2f448d85fed83f1f32f61c89def3245e218e2"));
var importBackupFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("492ae9bdcdf0348de164814085b49449f8e71128fe436fd6b98e93c48c9f8557"));
var listAppsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("f322fa902dfb427fef79a9b8d6c17e38b70ecb414d580672ce4840b31471555a"));
var setAppEnabledFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("24241ae3c1e1423089a9cf7287f4b1ec498b98f0a95d42a5e6102f90e5c6907b"));
var activityFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("bad2da0b4d528e0651680b1eb26066405fa7a31bb83bca2480c566fccdad27ff"));
var memoriesFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("2f510a3735bd1d1e21ab1439ab0c071fbcbadb05363922bce0a5101e6afb0d98"));
var addMemoryFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(memoryInput)).handler(createSsrRpc("3034c1564a836a71ade0d3a48a2f630534409930f1fee7e43ca687ddc43d89ba"));
var deleteMemoryFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("c099262b8c1fffaf2d057dc079fb917059f0d7eaf285cf96256a35d4c7e2833d"));
var clipboardListFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("5218fc6add9a36403da1d3fd0c652230787a2641b0b4c34d0f41997d57cdeb2f"));
var clipboardPushFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(clipboardPushInput)).handler(createSsrRpc("745a1a49a315c187c20c9b4e2a4c32c1fd9439926b474fc49b2103caddfe515b"));
var clipboardClearFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("4406efb4ae4f7d11aa89efff3c97fa74f3b2b9296d3de851770669eb2735aafc"));
var runShellFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(shellInput)).handler(createSsrRpc("5cb235602ebaa9f93db5f48707e33da4262922c4d12ab58bab08afc715ccf0a6"));
var aiChatFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(aiChatInput)).handler(createSsrRpc("44658924d105911e636df5d99467ed08dd21535e3d848268b822ce964429cddb"));
var aiConfirmFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(aiConfirmInput)).handler(createSsrRpc("e34b7cc1ac4ef385f1444c6b49e51bbf6c33857b65c5efb35b58ca887cd4eb26"));
var aiConversationsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("4d2dc32d22f570dbccfaed9e6aca2793ada5267392e2d1cc95462b63af1572a0"));
var aiConversationFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("b42985c503bc86f69df80c220270c18b4a8d32f85d5366f28fd300ce598b8f26"));
var aiDeleteConvFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("6c8646bf279f660d09950bef53ac5e7c4418f127591882d7864a4da76f5625ad"));
var aiStatusFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("e3d7984a0b578b1d5aba4aa1670c5adcc252faa865b4476887b8e76e3c7afbc6"));
createServerFn({ method: "GET" }).handler(createSsrRpc("f09710bda02b59b5f2ebfc7cc61067a3c66335e3054245c750915daa007482e5"));
var bulkTrashFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(bulkPathsInput)).handler(createSsrRpc("b8705d997492b5d4005165024973e2e55b2e98cd8a3d8564d38f5cf3e09f1900"));
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(bulkPathsInput)).handler(createSsrRpc("50823c0b3c5af20d44b4c51c34bc71c9d3b480b0959d803823b96efe65e82112"));
var bulkMoveFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(bulkMoveInput)).handler(createSsrRpc("7637d9019fcd5a90c97446afc89773894419afc16aa7124cc74a57da91350dab"));
var bulkCopyFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(bulkMoveInput)).handler(createSsrRpc("4c54a55074d57a7e64b64b03cac628712d65cfb512e902e815b35c2cfd8ed122"));
var createShareFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(createShareInput)).handler(createSsrRpc("006ea1f627caadb90a3095bd7dc2e704aecba778db45b5dc7c856d4f7bcf07e2"));
var listSharesFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("304edeb0c4218c7d51947e9b966a06c768b7eb1b60f070e386e92598c711bba4"));
var revokeShareFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("4cdfe3c1c99c1ab81e0b68416807fe1c28be5b2789050fee4b7347f02b75b3b4"));
var resolveShareFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(resolveShareInput)).handler(createSsrRpc("43ad8b6c036e4da3cb25608c309e0cf1043a8538558498dd5549f6bf1cf3df2b"));
var listCommentsFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(pathInput)).handler(createSsrRpc("b240aa3e1fea5ae38aaa7a7526123052ad32dcf663cdc230d891ebedfa31da39"));
var addCommentFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(addCommentInput)).handler(createSsrRpc("17104de94ad4920c4eba3019eb5ba6d3a2ddf87372d045d86542fee261f988dc"));
var deleteCommentFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("9a44b870790f6e838b72316f9b641034f7218d4cf3ee4f17cc387bba5174abef"));
var setTagsFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(tagsInput)).handler(createSsrRpc("19cd095c7244587d4d92d378b729a060eac172f10aff9d57e185ad247b4149ab"));
var listTagsFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(createSsrRpc("8e40a0ceb7fb85a6632abf85bed043673847aeebea61e23af80f6de531252994"));
var filesByTagFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("4e4339d7f211b76d70ceea34ee237314273717f5aeac01bdc973a17d5fc2ae04"));
var thumbnailFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(pathInput)).handler(createSsrRpc("39ebfb92453cc8ec630dc84a45e378f1a85b40db88fd28f46e88bbe5e693c286"));
var zipCreateFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(zipCreateInput)).handler(createSsrRpc("d23334562d36aed99ce643495902c7e5f0ef194c6a4a8370971daf5fbf4af2ed"));
var zipExtractFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(zipExtractInput)).handler(createSsrRpc("dd160b61bdf5834e03820dda63145a38740b61087a70cb3fff998fbcd2ac6e6c"));
var noteFoldersFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("93947072206923137b3798eb77b4fcd17b9f911a5ccec7c57dcb82626482ff0c"));
var createNoteFolderFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("aaa1a7bce594fa2c8593b27f07e083be13d1c1c935e026bb996f22ec9a5b6a68"));
var deleteNoteFolderFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("2210b30cba35ab76cc14ba16d60267f6b26892a774c342b4611caec2a9e28926"));
var moveNoteFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("45c0d64086a43a23b66e1f00e9ae0bf29b61ea73b6cd592f30da0d104d8a3910"));
var noteLinksFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("89765c5d64108b79f917f6c9cecc9a0c5f269329cde61e58ccb5b391ef27e894"));
var exportNoteFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("a152fcbd752566916618553b650dbc88c02e04edfd9230be90d73cad50f84f99"));
var sessionsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("6fc4062cb6bb61779adc70d8191edf6570e9f19d30e7498ffdf6bea42a4963a4"));
var revokeSessionFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("5db4f990fe8343c6e5a0b3e8689a5712cb3dbe11f194a0ac03af76a8f0cd4a6e"));
var deleteAccountFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(deleteAccountInput)).handler(createSsrRpc("9b480e8452b66d50d9001a5fe15dfb099063aeeabec95eeb5a31d07d59fee436"));
var saveDesktopFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("4656bfd91b4b61f07b08e5850b66b5bf7b8a57a7ba68affe92d5af85b28af328"));
var loadDesktopFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("7fb84fc3b60c142cfd4ee2841f986a5f4bc6e5a40ae1787d0a99254a22302ea8"));
var applyMutationFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("ffcd16b9b2bf7e3007d7a451bbca1932ffb5593e9b0834337c7cad13fbbe94e7"));
var completeRecurringFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(idInput)).handler(createSsrRpc("01a54a788276f6a152a3ebd4a3897e2ea111f1bf13220fcb67fd8da359157bb4"));
var filterTodosFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(createSsrRpc("a96b05c0afecc2e27592e140280a3e86cc830e09cf197cda339eec2e98096403"));
var listEventsExpandedFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("0f0082af95afad13dfd32dc64af419f092c0a9b0c57266a81550462c287e9212"));
var clearSearchHistoryFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("d4606826af6d2c038c1328f44c67afcc02024c77a949ab45dcc095749c4f79d5"));
var aiUpdateConvFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("070e1e5e6a9874da8f2f780f73997bf366aa6976c46ff2c689f308bcb1d0b339"));
createServerFn({ method: "GET" }).handler(createSsrRpc("b6dd2a04872d40b9c7b6ba8fa946b140ac766a7354877fc296d26c3f50de1932"));
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(bulkPathsInput)).handler(createSsrRpc("6ccfcd67bd473f68dc1fb996386160b5ea4f7b91972c3562927b6e095760c623"));
var bulkTagFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(bulkTagInput)).handler(createSsrRpc("38304611a2adeb066263818ed26a6a23310d1ec90a181d9e18cdcc85a6496baa"));
var zipListFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(validated(pathInput)).handler(createSsrRpc("cbd886868c716b356adcdbf1d4246d71d3f42d3ec1ed36c40c4284b739974bff"));
var notificationActionFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("20500a3b54d126f19746352b5a8e70980a1cb31550112d154d1183b4ec42829f"));
var updateMemoryFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("c89d37f14c878cbf39e90c26dd2454d7dce91973a101e932b9fd0912db726c90"));
var pendingMutationsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("c465b241f95d65cbeb35b9534b76e0b802ea2515cabbdbeda9c3dddbfd239005"));
// src/os/HomeGate.tsx
/** Boot splash shown while the signed-in session resolves. */
function BootSplash() {
	return /* @__PURE__ */ jsxs("main", {
		className: "relative grid min-h-screen place-items-center px-6",
		children: [/* @__PURE__ */ jsx(Wallpaper, {
			id: "aurora",
			dim: .22
		}), /* @__PURE__ */ jsxs("div", {
			className: "glass-strong relative z-10 w-full max-w-sm rounded-3xl p-8 text-center",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "mx-auto grid size-14 place-items-center rounded-2xl border border-line bg-surface-1",
					children: /* @__PURE__ */ jsx(TrosmosMark, { size: 26 })
				}),
				/* @__PURE__ */ jsx("h1", {
					className: "mt-4 font-display text-2xl",
					children: "Trosmos OS"
				}),
				/* @__PURE__ */ jsxs("p", {
					className: "mt-1 text-sm text-muted",
					children: ["Starting your workspace · ", OS_VERSION]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mx-auto mt-5 h-1 w-32 overflow-hidden rounded-full bg-surface-2",
					children: /* @__PURE__ */ jsx("div", { className: "h-full w-1/2 animate-pulse rounded-full bg-[var(--accent)]" })
				})
			]
		})]
	});
}
/**
* Render `children` only for a signed-in user; resolve the session first,
* otherwise show the lock/sign-in screen. Shared by `/`, `/app/$appId`
* and `/share/$token` so deep links behave exactly like the front door.
*/
function HomeGate({ children }) {
	const { user, isPending } = useCurrentUserState();
	if (isPending) return /* @__PURE__ */ jsx(BootSplash, {});
	if (!user) return /* @__PURE__ */ jsx(LockScreen, {});
	return /* @__PURE__ */ jsx(Fragment, { children });
}
export { importBackupFn as $, zipExtractFn as $t, createNoteFolderFn as A, runShellFn as At, deleteNoteFolderFn as B, statsFn as Bt, clipboardPushFn as C, removeFn as Ct, createFileFn as D, restoreVersionFn as Dt, createEventFn as E, restoreFn as Et, deleteAccountFn as F, searchHistoryFn as Ft, enqueueJobFn as G, updateMemoryFn as Gt, deleteWorkspaceFn as H, thumbnailFn as Ht, deleteCommentFn as I, sessionsFn as It, favoriteFn as J, updateTodoFn as Jt, exportBackupFn as K, updateNoteFn as Kt, deleteEventFn as L, setAppEnabledFn as Lt, createTodoFn as M, saveDesktopFn as Mt, createWorkspaceFn as N, saveLayoutFn as Nt, createFolderFn as O, revokeSessionFn as Ot, decode as P, searchFn as Pt, getSettingsFn as Q, zipCreateFn as Qt, deleteMemoryFn as R, setSettingsFn as Rt, clipboardListFn as S, recentFn as St, copyFn as T, resolveShareFn as Tt, dismissNotifFn as U, trashFn as Ut, deleteTodoFn as V, switchWorkspaceFn as Vt, emptyTrashFn as W, updateEventFn as Wt, filterTodosFn as X, workspacesFn as Xt, filesByTagFn as Y, versionsFn as Yt, getNoteFn as Z, writeFileFn as Zt, bulkTagFn as _, noteFoldersFn as _t, aiChatFn as a, listJobsFn as at, clearSearchHistoryFn as b, pendingMutationsFn as bt, aiConversationsFn as c, listSharesFn as ct, aiUpdateConvFn as d, listTrashFn as dt, zipListFn as en, listAppsFn as et, applyMutationFn as f, loadDesktopFn as ft, bulkMoveFn as g, moveNoteFn as gt, bulkCopyFn as h, memoriesFn as ht, addMemoryFn as i, listFavoritesFn as it, createShareFn as j, safeArray as jt, createNoteFn as k, revokeShareFn as kt, aiDeleteConvFn as l, listTagsFn as lt, bootOs as m, markNotifFn as mt, activityFn as n, listDirFn as nt, aiConfirmFn as o, listNotesFn as ot, asArray as p, loadLayoutFn as pt, exportNoteFn as q, updateProfileFn as qt, addCommentFn as r, listEventsExpandedFn as rt, aiConversationFn as s, listNotificationsFn as st, HomeGate as t, listCommentsFn as tt, aiStatusFn as u, listTodosFn as ut, bulkTrashFn as v, noteLinksFn as vt, completeRecurringFn as w, renameFn as wt, clipboardClearFn as x, readFileFn as xt, cancelJobFn as y, notificationActionFn as yt, deleteNoteFn as z, setTagsFn as zt };
