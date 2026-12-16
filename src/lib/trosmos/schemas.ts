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
import { z } from "zod";
import { fail } from "./errors.ts";

const PATH_MAX = 1024;
const ID_MAX = 128;

/** Wrap a zod schema as a TanStack `createServerFn` validator. */
export function validated<S extends z.ZodTypeAny>(schema: S) {
  return (input: unknown): z.infer<S> => {
    const parsed = schema.safeParse(input ?? {});
    if (!parsed.success) {
      const field = parsed.error.issues[0];
      const where = field?.path?.length ? `${field.path.join(".")}: ` : "";
      fail(400, `Invalid input — ${where}${field?.message || "unexpected shape"}`, "VALIDATION");
    }
    return parsed.data;
  };
}

export const pathSchema = z.string().min(1).max(PATH_MAX);
export const idSchema = z.string().min(1).max(ID_MAX);
export const nameSchema = z.string().min(1).max(255);
export const pathsSchema = z.array(pathSchema).min(1).max(200);

export const listDirInput = z.object({
  path: pathSchema.optional(),
  sort: z.string().max(32).optional(),
  q: z.string().max(200).optional(),
});

export const pathInput = z.object({ path: pathSchema });

export const createFolderInput = z.object({ parent: pathSchema, name: nameSchema });

export const createFileInput = z.object({
  parent: pathSchema,
  name: nameSchema,
  content: z.string().max(2_200_000).optional(),
  encoding: z.enum(["utf8", "base64"]).optional(),
});

export const writeFileInput = z.object({
  path: pathSchema,
  content: z.string().max(2_200_000),
  encoding: z.enum(["utf8", "base64"]).optional(),
});

export const renameInput = z.object({ path: pathSchema, name: nameSchema });

export const moveInput = z.object({ path: pathSchema, destination: pathSchema });
export const copyInput = z.object({
  path: pathSchema,
  destination: pathSchema,
  name: nameSchema.optional(),
});

export const restoreVersionInput = z.object({
  path: pathSchema,
  version: z.number().int().min(1).max(10_000),
});

export const searchInput = z.object({ query: z.string().max(500) });

export const idInput = z.object({ id: idSchema });

/**
 * Settings are a partial record by design (custom themes etc. evolve), but
 * the shape is bounded: at most 80 keys and 32 KB of JSON, so a client
 * cannot persist unbounded blobs through the settings endpoint.
 */
export const settingsInput = z
  .record(z.string().max(64), z.unknown())
  .refine((v) => Object.keys(v).length <= 80 && JSON.stringify(v).length <= 32_768, {
    message: "settings payload too large",
  });

export const profileInput = z.object({
  displayName: z.string().max(120).optional(),
  timezone: z.string().max(64).optional(),
});

export const bulkPathsInput = z.object({ paths: pathsSchema });

export const bulkMoveInput = z.object({
  paths: pathsSchema,
  destination: pathSchema,
  onConflict: z.enum(["overwrite", "rename", "skip"]).optional(),
});

export const shareTokenSchema = z
  .string()
  .min(8)
  .max(256)
  .regex(/^[A-Za-z0-9_-]+$/, "share token looks malformed");

export const createShareInput = z.object({
  path: pathSchema,
  title: z.string().max(200).optional(),
  expiresAt: z.string().max(64).nullable().optional(),
});

export const resolveShareInput = z.object({ token: shareTokenSchema });

export const addCommentInput = z.object({
  path: pathSchema,
  body: z.string().min(1).max(4000),
});

export const tagsInput = z.object({
  path: pathSchema,
  tags: z.array(z.string().max(64)).max(50),
});

export const bulkTagInput = z.object({
  paths: pathsSchema,
  tags: z.array(z.string().max(64)).max(50),
});

export const aiChatInput = z.object({
  message: z.string().min(1).max(12_000),
  conversationId: z.string().max(ID_MAX).nullable().optional(),
});

export const aiConfirmInput = z.object({
  invocationId: idSchema,
  allow: z.boolean(),
});

export const shellInput = z.object({
  command: z.string().min(1).max(4000),
  cwd: pathSchema,
});

export const clipboardPushInput = z.object({ text: z.string().max(100_000) });
export const memoryInput = z.object({ content: z.string().min(1).max(2000) });

export const zipListInput = z.object({ path: pathSchema });
export const zipExtractInput = z.object({
  path: pathSchema,
  dest: pathSchema.optional(),
});
export const zipCreateInput = z.object({
  paths: pathsSchema,
  dest: pathSchema.optional(),
  name: nameSchema.optional(),
});

/** Account deletion requires the literal confirmation phrase. */
export const deleteAccountInput = z.object({
  confirm: z.literal("DELETE"),
});

export const noteCreateInput = z.object({
  title: z.string().max(500).optional(),
  content: z.string().max(500_000).optional(),
  workspaceId: z.string().max(ID_MAX).nullable().optional(),
  tags: z.array(z.string().max(64)).max(50).optional(),
});
