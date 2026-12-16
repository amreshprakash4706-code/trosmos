import { createMiddleware } from "./ssr.mjs";
import { _enum, array, boolean, literal, number, object, record, string, unknown } from "../_libs/zod.mjs";
// node_modules/.nitro/vite/services/ssr/assets/schemas-BlT2PIIa.js
/**
* Auth middleware for server functions — the standard way to get the caller's
* verified user id. When deployed the session cookie is same-origin and rides
* along automatically. In the live preview the client also forwards the bearer
* token (partitioned cookies) via the `.client` hook below — call sites do not
* thread it themselves.
*
*   import { createServerFn } from "@tanstack/react-start";
*   import { getSql } from "@/lib/db";
*   import { authMiddleware } from "@/lib/auth/middleware";
*
*   export const listTodos = createServerFn({ method: "GET" })
*     .middleware([authMiddleware])
*     .handler(async ({ context }) => {
*       const sql = await getSql();
*       return sql`select * from todos where user_id = ${context.userId}`;
*     });
*
* Signed out with auth on (live preview included) -> throws `UnauthorizedError`
* (see `verify.server.ts`). With auth disabled (`VITE_AUTH_ENABLED=false`, the
* shipped default) it resolves the shared dev user — but throws instead when a
* `DATABASE_URL` is also set, so an app without sign-in must not use this at
* all. On the auth-on path, use it on every server function that touches
* per-user data and scope every query by `context.userId`.
*/
var authMiddleware = createMiddleware({ type: "function" }).client(async ({ next }) => {
	const { getBearerToken } = await import("./client-CdwWOb78.mjs").then((n) => n.client_CdwWOb78_exports).then((n) => n.client_exports);
	return next({ sendContext: { bearerToken: getBearerToken() ?? void 0 } });
}).server(async ({ next, context }) => {
	const { assertSameSiteRequest } = await import("./isolation.server-DT3dSKMi.mjs");
	const { requireUserId } = await import("./verify.server-BUMKx6hz.mjs");
	assertSameSiteRequest();
	return next({ context: { userId: await requireUserId(context.bearerToken) } });
});
var TrosmosError = class extends Error {
	status;
	code;
	constructor(status, message, code = "TROSMOS") {
		super(message);
		this.name = "TrosmosError";
		this.status = status;
		this.code = code;
	}
};
function fail(status, message, code) {
	throw new TrosmosError(status, message, code ?? httpCode(status));
}
function httpCode(status) {
	if (status === 400) return "VALIDATION";
	if (status === 401) return "UNAUTHORIZED";
	if (status === 403) return "FORBIDDEN";
	if (status === 404) return "NOT_FOUND";
	if (status === 409) return "CONFLICT";
	if (status === 413) return "PAYLOAD_TOO_LARGE";
	if (status === 429) return "RATE_LIMIT";
	if (status === 503) return "UNAVAILABLE";
	return "ERROR";
}
/**
* Runtime input validation for Trosmos server functions (A2 / W2.3).
*
* The 87 legacy `.validator((input) => input)` casts trusted every shape the
* client sent. This module is the strangler replacement: zod schemas shared
* by client and server, applied first to the high-risk surfaces (file/batch
* operations, shares, AI chat, shell, clipboard, settings, account delete).
* A schema failure becomes a typed 400 with field names — never a stack
* trace, never a half-applied mutation.
*
* Bounds mirror the server-side limits the handlers already enforce
* (vfs.server.ts quota checks, AI message cap, comment cap in
* vfs-extra.server.ts) so valid UI traffic is unaffected, and every schema
* is `.passthrough()`-tolerant via zod's default strip-unknown behaviour
* being opt-in per schema below: unknown keys are dropped, which is safe
* because handlers only read declared fields.
*/
var PATH_MAX = 1024;
var ID_MAX = 128;
/** Wrap a zod schema as a TanStack `createServerFn` validator. */
function validated(schema) {
	return (input) => {
		const parsed = schema.safeParse(input ?? {});
		if (!parsed.success) {
			const field = parsed.error.issues[0];
			fail(400, `Invalid input — ${field?.path?.length ? `${field.path.join(".")}: ` : ""}${field?.message || "unexpected shape"}`, "VALIDATION");
		}
		return parsed.data;
	};
}
var pathSchema = string().min(1).max(PATH_MAX);
var idSchema = string().min(1).max(ID_MAX);
var nameSchema = string().min(1).max(255);
var pathsSchema = array(pathSchema).min(1).max(200);
var listDirInput = object({
	path: pathSchema.optional(),
	sort: string().max(32).optional(),
	q: string().max(200).optional()
});
var pathInput = object({ path: pathSchema });
var createFolderInput = object({
	parent: pathSchema,
	name: nameSchema
});
var createFileInput = object({
	parent: pathSchema,
	name: nameSchema,
	content: string().max(22e5).optional(),
	encoding: _enum(["utf8", "base64"]).optional()
});
var writeFileInput = object({
	path: pathSchema,
	content: string().max(22e5),
	encoding: _enum(["utf8", "base64"]).optional()
});
var renameInput = object({
	path: pathSchema,
	name: nameSchema
});
var moveInput = object({
	path: pathSchema,
	destination: pathSchema
});
var copyInput = object({
	path: pathSchema,
	destination: pathSchema,
	name: nameSchema.optional()
});
var restoreVersionInput = object({
	path: pathSchema,
	version: number().int().min(1).max(1e4)
});
var searchInput = object({ query: string().max(500) });
var idInput = object({ id: idSchema });
/**
* Settings are a partial record by design (custom themes etc. evolve), but
* the shape is bounded: at most 80 keys and 32 KB of JSON, so a client
* cannot persist unbounded blobs through the settings endpoint.
*/
var settingsInput = record(string().max(64), unknown()).refine((v) => Object.keys(v).length <= 80 && JSON.stringify(v).length <= 32768, { message: "settings payload too large" });
var profileInput = object({
	displayName: string().max(120).optional(),
	timezone: string().max(64).optional()
});
var bulkPathsInput = object({ paths: pathsSchema });
var bulkMoveInput = object({
	paths: pathsSchema,
	destination: pathSchema,
	onConflict: _enum([
		"overwrite",
		"rename",
		"skip"
	]).optional()
});
var shareTokenSchema = string().min(8).max(256).regex(/^[A-Za-z0-9_-]+$/, "share token looks malformed");
var createShareInput = object({
	path: pathSchema,
	title: string().max(200).optional(),
	expiresAt: string().max(64).nullable().optional()
});
var resolveShareInput = object({ token: shareTokenSchema });
var addCommentInput = object({
	path: pathSchema,
	body: string().min(1).max(4e3)
});
var tagsInput = object({
	path: pathSchema,
	tags: array(string().max(64)).max(50)
});
var bulkTagInput = object({
	paths: pathsSchema,
	tags: array(string().max(64)).max(50)
});
var aiChatInput = object({
	message: string().min(1).max(12e3),
	conversationId: string().max(ID_MAX).nullable().optional()
});
var aiConfirmInput = object({
	invocationId: idSchema,
	allow: boolean()
});
var shellInput = object({
	command: string().min(1).max(4e3),
	cwd: pathSchema
});
var clipboardPushInput = object({ text: string().max(1e5) });
var memoryInput = object({ content: string().min(1).max(2e3) });
object({ path: pathSchema });
var zipExtractInput = object({
	path: pathSchema,
	dest: pathSchema.optional()
});
var zipCreateInput = object({
	paths: pathsSchema,
	dest: pathSchema.optional(),
	name: nameSchema.optional()
});
/** Account deletion requires the literal confirmation phrase. */
var deleteAccountInput = object({ confirm: literal("DELETE") });
var noteCreateInput = object({
	title: string().max(500).optional(),
	content: string().max(5e5).optional(),
	workspaceId: string().max(ID_MAX).nullable().optional(),
	tags: array(string().max(64)).max(50).optional()
});
export { TrosmosError, addCommentInput, aiChatInput, aiConfirmInput, authMiddleware, bulkMoveInput, bulkPathsInput, bulkTagInput, clipboardPushInput, copyInput, createFileInput, createFolderInput, createShareInput, deleteAccountInput, fail, idInput, listDirInput, memoryInput, moveInput, noteCreateInput, pathInput, profileInput, renameInput, resolveShareInput, restoreVersionInput, searchInput, settingsInput, shellInput, tagsInput, validated, writeFileInput, zipCreateInput, zipExtractInput };
