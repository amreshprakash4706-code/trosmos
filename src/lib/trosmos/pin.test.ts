import test from "node:test";
import assert from "node:assert/strict";
import { hashPin, isValidPin, verifyPin } from "./pin.ts";

test("PINs are only accepted in the documented shape", () => {
  for (const good of ["1234", "0000", "98765432"]) assert.equal(isValidPin(good), true, good);
  for (const bad of ["123", "123456789", "", "12a4", " 1234", "1234 ", "①234"]) {
    assert.equal(isValidPin(bad), false, bad);
  }
});

test("hashing is salted, stable and never returns the PIN", async () => {
  const a = await hashPin("1234");
  const b = await hashPin("1234");
  assert.equal(a, b);
  assert.equal(a.length, 64);
  assert.match(a, /^[0-9a-f]{64}$/);
  assert.ok(!a.includes("1234"));
  assert.notEqual(a, await hashPin("1235"));
});

test("verification accepts the matching PIN only", async () => {
  const stored = await hashPin("730914");
  assert.equal(await verifyPin("730914", stored), true);
  assert.equal(await verifyPin("730915", stored), false);
  assert.equal(await verifyPin("", stored), false);
});

test("no stored PIN means the session is not PIN-protected", async () => {
  assert.equal(await verifyPin("", null), true);
  assert.equal(await verifyPin("anything", undefined), true);
});

test("a truncated stored digest never matches", async () => {
  const stored = await hashPin("4321");
  assert.equal(await verifyPin("4321", stored.slice(0, 32)), false);
});
