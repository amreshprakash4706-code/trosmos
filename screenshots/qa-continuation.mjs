/**
 * Continuation-slice browser QA (Windows equivalent of browser-smoke.mjs,
 * whose /workspace-only output guard cannot pass on this checkout).
 * Covers: lock screen (desktop+mobile), signed-out deep-link gating,
 * sign-up, signed-in deep links, unknown-app state, viewer error state.
 */
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const HERE = dirname(fileURLToPath(import.meta.url));

const BASE = process.env.QA_BASE || "http://127.0.0.1:8080";
const TAG = process.env.QA_BASE ? "built" : "cont";
const results = [];
const errors = [];

async function snap(page, name) {
  const path = join(HERE, name);
  await page.screenshot({ path });
  const text = await page.locator("body").innerText().catch(() => "");
  results.push({ name, path, snippet: text.replace(/\s+/g, " ").slice(0, 220) });
  return text;
}

const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox"],
  // Playwright's bundled chromium is not downloaded on this Windows box;
  // the installed Chrome is the same engine/build channel.
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
});

// ---- signed-out: home desktop + mobile, gated deep links ----
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const page = await ctx.newPage();
page.on("console", (m) => { if (m.type() === "error") errors.push(`console: ${m.text()}`); });
page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));

await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 90000 });
await page.waitForTimeout(4000);
await snap(page, "qa-cont-lock-desktop.png");

await page.goto(`${BASE}/app/files`, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(3000);
const gatedFiles = await snap(page, "qa-cont-app-files-gated.png");

await page.goto(`${BASE}/share/testtoken123456`, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(3000);
await snap(page, "qa-cont-share-gated.png");

const mob = await browser.newContext({ viewport: { width: 390, height: 844 } });
const mobPage = await mob.newPage();
mobPage.on("pageerror", (e) => errors.push(`mobile pageerror: ${e.message}`));
await mobPage.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 90000 });
await mobPage.waitForTimeout(4000);
await snap(mobPage, "qa-cont-lock-mobile.png");
await mob.close();

// ---- sign up (fresh account in the persistent dev DB) ----
const stamp = Date.now();
const email = `qa-${stamp}@trosmos.local`;
await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(2500);
await page.getByRole("button", { name: /New here\? Create an account/ }).click();
await page.getByPlaceholder("Display name").fill("QA Tester");
await page.getByPlaceholder("Email").fill(email);
await page.getByPlaceholder(/Password/).fill("qa-password-123");
await page.getByRole("button", { name: /Create account/ }).click();
await page.waitForTimeout(8000);
const afterSignup = await snap(page, "qa-cont-desktop-after-signup.png");

// ---- signed-in deep links ----
await page.goto(`${BASE}/app/notes`, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(5000);
await snap(page, "qa-cont-app-notes.png");

await page.goto(`${BASE}/app/viewer?path=/Home`, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(5000);
await snap(page, "qa-cont-viewer-error.png");

await page.goto(`${BASE}/app/notarealapp`, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(4000);
const unknownApp = await snap(page, "qa-cont-unknown-app.png");

await browser.close();
writeFileSync(new URL("./qa-cont-results.json", import.meta.url), JSON.stringify({
  email,
  gatedFilesHasLock: /sign in to continue/i.test(gatedFiles),
  afterSignupSnippet: afterSignup.replace(/\s+/g, " ").slice(0, 300),
  unknownAppHasNotFound: /No such app/.test(unknownApp),
  errors,
  results,
}, null, 2));
console.log(JSON.stringify({ email, gatedFilesHasLock: /sign in to continue/i.test(gatedFiles), unknownAppHasNotFound: /No such app/.test(unknownApp), errors }, null, 2));
