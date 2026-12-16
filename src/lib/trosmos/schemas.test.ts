import { test } from "node:test";
import assert from "node:assert/strict";
import {
  validated,
  pathInput,
  bulkMoveInput,
  createShareInput,
  resolveShareInput,
  aiChatInput,
  settingsInput,
  deleteAccountInput,
  writeFileInput,
} from "./schemas.ts";

function throws400(fn: () => unknown) {
  assert.throws(fn, (e: unknown) => {
    const err = e as { status?: number; code?: string };
    return err.status === 400 && err.code === "VALIDATION";
  });
}

test("valid inputs pass and unknown keys are dropped", () => {
  assert.deepEqual(validated(pathInput)({ path: "/Home", evil: 1 }), { path: "/Home" });
  assert.deepEqual(validated(aiChatInput)({ message: "hi", conversationId: null }), {
    message: "hi",
    conversationId: null,
  });
});

test("missing/oversized/wrong-type inputs fail with typed 400", () => {
  throws400(() => validated(pathInput)({}));
  throws400(() => validated(pathInput)({ path: 42 }));
  throws400(() => validated(pathInput)({ path: "/" + "x".repeat(2000) }));
  throws400(() => validated(writeFileInput)({ path: "/a", content: "x".repeat(3_000_000) }));
  throws400(() => validated(aiChatInput)({ message: "" }));
  throws400(() => validated(aiChatInput)({ message: "x".repeat(12_001) }));
});

test("bulk path arrays are bounded", () => {
  assert.equal(validated(bulkMoveInput)({ paths: ["/a"], destination: "/b" }).paths.length, 1);
  throws400(() => validated(bulkMoveInput)({ paths: [], destination: "/b" }));
  throws400(() =>
    validated(bulkMoveInput)({ paths: Array.from({ length: 201 }, () => "/a"), destination: "/b" }),
  );
  throws400(() => validated(bulkMoveInput)({ paths: ["/a"], destination: "/b", onConflict: "nuke" }));
});

test("share tokens must look like tokens", () => {
  assert.equal(validated(resolveShareInput)({ token: "abcDEF123-_xyz" }).token.length > 8, true);
  throws400(() => validated(resolveShareInput)({ token: "short" }));
  throws400(() => validated(resolveShareInput)({ token: "../etc/passwd!!" }));
  assert.equal(validated(createShareInput)({ path: "/Home/x.txt" }).path, "/Home/x.txt");
  throws400(() => validated(createShareInput)({ path: "/x", title: "t".repeat(201) }));
});

test("settings payloads are size-bounded but otherwise open", () => {
  assert.deepEqual(validated(settingsInput)({ theme: "daylight", textScale: 1.25 }), {
    theme: "daylight",
    textScale: 1.25,
  });
  throws400(() => validated(settingsInput)(Object.fromEntries(Array.from({ length: 81 }, (_, i) => [`k${i}`, 1]))));
});

test("account deletion requires the literal phrase", () => {
  assert.deepEqual(validated(deleteAccountInput)({ confirm: "DELETE" }), { confirm: "DELETE" });
  throws400(() => validated(deleteAccountInput)({ confirm: "delete" }));
  throws400(() => validated(deleteAccountInput)({}));
});
