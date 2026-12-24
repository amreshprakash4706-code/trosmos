import { n as createMiddleware } from "../server.js";
import { z } from "zod";
// src/lib/auth/middleware.ts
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
	const { getBearerToken } = await import("./client-B2vTl_6l.js").then((n) => n.n);
	return next({ sendContext: { bearerToken: getBearerToken() ?? void 0 } });
}).server(async ({ next, context }) => {
	const { assertSameSiteRequest } = await import("./isolation.server-CRwJC4DT.js");
	const { requireUserId } = await import("./verify.server-C4B-Xuv0.js");
	assertSameSiteRequest();
	return next({ context: { userId: await requireUserId(context.bearerToken) } });
});
// src/lib/trosmos/errors.ts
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
// src/lib/trosmos/schemas.ts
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
var pathSchema = z.string().min(1).max(PATH_MAX);
var idSchema = z.string().min(1).max(ID_MAX);
var nameSchema = z.string().min(1).max(255);
var pathsSchema = z.array(pathSchema).min(1).max(200);
var listDirInput = z.object({
	path: pathSchema.optional(),
	sort: z.string().max(32).optional(),
	q: z.string().max(200).optional()
});
var pathInput = z.object({ path: pathSchema });
var createFolderInput = z.object({
	parent: pathSchema,
	name: nameSchema
});
var createFileInput = z.object({
	parent: pathSchema,
	name: nameSchema,
	content: z.string().max(22e5).optional(),
	encoding: z.enum(["utf8", "base64"]).optional()
});
var writeFileInput = z.object({
	path: pathSchema,
	content: z.string().max(22e5),
	encoding: z.enum(["utf8", "base64"]).optional()
});
var renameInput = z.object({
	path: pathSchema,
	name: nameSchema
});
var moveInput = z.object({
	path: pathSchema,
	destination: pathSchema
});
var copyInput = z.object({
	path: pathSchema,
	destination: pathSchema,
	name: nameSchema.optional()
});
var restoreVersionInput = z.object({
	path: pathSchema,
	version: z.number().int().min(1).max(1e4)
});
var searchInput = z.object({ query: z.string().max(500) });
var idInput = z.object({ id: idSchema });
/**
* Settings are a partial record by design (custom themes etc. evolve), but
* the shape is bounded: at most 80 keys and 32 KB of JSON, so a client
* cannot persist unbounded blobs through the settings endpoint.
*/
var settingsInput = z.record(z.string().max(64), z.unknown()).refine((v) => Object.keys(v).length <= 80 && JSON.stringify(v).length <= 32768, { message: "settings payload too large" });
var profileInput = z.object({
	displayName: z.string().max(120).optional(),
	timezone: z.string().max(64).optional()
});
var bulkPathsInput = z.object({ paths: pathsSchema });
var bulkMoveInput = z.object({
	paths: pathsSchema,
	destination: pathSchema,
	onConflict: z.enum([
		"overwrite",
		"rename",
		"skip"
	]).optional()
});
var shareTokenSchema = z.string().min(8).max(256).regex(/^[A-Za-z0-9_-]+$/, "share token looks malformed");
var createShareInput = z.object({
	path: pathSchema,
	title: z.string().max(200).optional(),
	expiresAt: z.string().max(64).nullable().optional()
});
var resolveShareInput = z.object({ token: shareTokenSchema });
var addCommentInput = z.object({
	path: pathSchema,
	body: z.string().min(1).max(4e3)
});
var tagsInput = z.object({
	path: pathSchema,
	tags: z.array(z.string().max(64)).max(50)
});
var bulkTagInput = z.object({
	paths: pathsSchema,
	tags: z.array(z.string().max(64)).max(50)
});
var aiChatInput = z.object({
	message: z.string().min(1).max(12e3),
	conversationId: z.string().max(ID_MAX).nullable().optional()
});
var aiConfirmInput = z.object({
	invocationId: idSchema,
	allow: z.boolean()
});
var shellInput = z.object({
	command: z.string().min(1).max(4e3),
	cwd: pathSchema
});
var clipboardPushInput = z.object({ text: z.string().max(1e5) });
var memoryInput = z.object({ content: z.string().min(1).max(2e3) });
z.object({ path: pathSchema });
var zipExtractInput = z.object({
	path: pathSchema,
	dest: pathSchema.optional()
});
var zipCreateInput = z.object({
	paths: pathsSchema,
	dest: pathSchema.optional(),
	name: nameSchema.optional()
});
/** Account deletion requires the literal confirmation phrase. */
var deleteAccountInput = z.object({ confirm: z.literal("DELETE") });
var noteCreateInput = z.object({
	title: z.string().max(500).optional(),
	content: z.string().max(5e5).optional(),
	workspaceId: z.string().max(ID_MAX).nullable().optional(),
	tags: z.array(z.string().max(64)).max(50).optional()
});
export { zipExtractInput as A, searchInput as C, validated as D, tagsInput as E, fail as M, authMiddleware as N, writeFileInput as O, restoreVersionInput as S, shellInput as T, noteCreateInput as _, bulkPathsInput as a, renameInput as b, copyInput as c, createShareInput as d, deleteAccountInput as f, moveInput as g, memoryInput as h, bulkMoveInput as i, TrosmosError as j, zipCreateInput as k, createFileInput as l, listDirInput as m, aiChatInput as n, bulkTagInput as o, idInput as p, aiConfirmInput as r, clipboardPushInput as s, addCommentInput as t, createFolderInput as u, pathInput as v, settingsInput as w, resolveShareInput as x, profileInput as y };
