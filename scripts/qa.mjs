/**
 * Browser QA harness for Trosmos OS.
 *
 * Drives the real app in Microsoft Edge (the bundled Chromium is not installed
 * on this host), signs in with a real account, and captures:
 *   - desktop screenshots (1440x900) for each requested theme
 *   - a mobile screenshot (390x844)
 *   - every console error / page error / failed request
 *
 * Usage:
 *   node scripts/qa.mjs --url http://127.0.0.1:8080 --out screenshots/dev
 *   node scripts/qa.mjs --themes midnight,daylight --mobile
 */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";

const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  if (i >= 0 && args[i + 1] && !args[i + 1].startsWith("--")) return args[i + 1];
  return fallback;
};
const flag = (name) => args.includes(`--${name}`);

const BASE = arg("url", "http://127.0.0.1:8080").replace(/\/$/, "");
const OUT = resolve(arg("out", "screenshots/dev"));
const THEMES = arg("themes", "midnight").split(",").filter(Boolean);
const MOBILE = flag("mobile");
const EMAIL = arg("email", "qa@trosmos.test");
const PASSWORD = arg("password", "Trosmos-QA-2026!");
const STATE_FILE = resolve(".qa/auth.json");

mkdirSync(OUT, { recursive: true });
mkdirSync(dirname(STATE_FILE), { recursive: true });

const problems = [];
const shots = [];

function watch(page, label) {
  page.on("console", (msg) => {
    if (msg.type() === "error") problems.push({ kind: "console", label, text: msg.text() });
  });
  page.on("pageerror", (err) => problems.push({ kind: "pageerror", label, text: String(err?.message || err) }));
  page.on("requestfailed", (req) => {
    const url = req.url();
    // Long-polling and cancelled navigations are noise.
    if (url.includes("/api/auth/get-session")) return;
    problems.push({ kind: "requestfailed", label, text: `${url} — ${req.failure()?.errorText ?? "failed"}` });
  });
  page.on("response", (res) => {
    if (res.status() >= 500) problems.push({ kind: "http", label, text: `${res.status()} ${res.url()}` });
  });
}

async function shot(page, name) {
  const file = resolve(OUT, `${name}.png`);
  await page.screenshot({ path: file, fullPage: false });
  shots.push(file);
  return file;
}

async function signIn(page) {
  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" }).catch(() => {});
  const form = await page
    .locator('input[placeholder="Email"]')
    .first()
    .waitFor({ state: "visible", timeout: 30_000 })
    .then(() => true)
    .catch(() => false);
  if (!form) {
    // Already signed in via the stored state and the desktop mounted instead.
    await page.waitForTimeout(2500);
    return;
  }

  const createToggle = page.getByRole("button", { name: /Create an account/i });
  if (await createToggle.count()) {
    await createToggle.first().click();
    await page.getByPlaceholder("Display name").waitFor({ state: "visible", timeout: 10_000 });
  }
  await page.getByPlaceholder("Display name").fill("QA Operator");
  await page.getByPlaceholder("Email").fill(EMAIL);
  await page.getByPlaceholder(/Password/i).fill(PASSWORD);
  await page.getByRole("button", { name: /Create account|Sign in/ }).first().click();
  await page.waitForURL("**/", { timeout: 30_000 }).catch(() => {});
  await page.waitForTimeout(3500);
}

async function setTheme(page, theme) {
  const applied = await page.evaluate((id) => {
    if (typeof window.trosmosSettings === "function") {
      window.trosmosSettings({ theme: id }, { immediate: true });
      return true;
    }
    return false;
  }, theme);
  if (!applied) problems.push({ kind: "harness", label: "theme", text: `settings writer missing when setting ${theme}` });
  await page.waitForTimeout(1100);
}

const browser = await chromium.launch({ channel: "msedge", headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  storageState: existsSync(STATE_FILE) ? JSON.parse(readFileSync(STATE_FILE, "utf8")) : undefined,
});
const page = await context.newPage();
watch(page, "desktop");

try {
  await signIn(page);
  await shot(page, "desktop-home");

  for (const theme of THEMES) {
    await setTheme(page, theme);
    await shot(page, `desktop-${theme}`);
  }

  if (flag("settings")) {
    await page.evaluate(() => {
      const store = window.trosmos;
      store?.getState?.().openApp("settings");
    });
    await page.waitForTimeout(1200);
    await shot(page, `settings-${THEMES[THEMES.length - 1]}`);
  }

  if (MOBILE) {
    const mobile = await context.newPage();
    await mobile.setViewportSize({ width: 390, height: 844 });
    watch(mobile, "mobile");
    await mobile.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
    await mobile.waitForTimeout(2200);
    await shot(mobile, "mobile-home");
    await mobile.close();
  }

  await context.storageState({ path: STATE_FILE });
} catch (err) {
  problems.push({ kind: "harness", label: "run", text: String(err?.stack || err) });
} finally {
  const report = { url: BASE, shots, problems };
  writeFileSync(resolve(OUT, "report.json"), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  await browser.close();
}
