import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const sw = readFileSync(join(here, "../../../public/sw.js"), "utf8");

test("service worker never caches api/server-function traffic", () => {
  assert.match(sw, /startsWith\("\/api\/"\)/);
  assert.match(sw, /_serverFn/);
  assert.match(sw, /request\.method !== "GET"/);
  assert.match(sw, /url\.origin !== self\.location\.origin/);
});

test("service worker caches only the shell and static assets", () => {
  assert.match(sw, /isStaticAsset/);
  assert.match(sw, /network-first|Navigations: network-first/);
  assert.match(sw, /cache\.put\("\/", fresh\.clone\(\)\)/);
});

test("service worker supports the waiting-update flow", () => {
  assert.match(sw, /SKIP_WAITING/);
  assert.match(sw, /clients\.claim/);
});
