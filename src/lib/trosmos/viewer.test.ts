import { test } from "node:test";
import assert from "node:assert/strict";
import { classifyViewer, safeBlobMime, isSourceKind } from "./viewer.ts";

test("html/svg/js are always source, whatever the claimed mime", () => {
  assert.equal(classifyViewer("text/html", "evil.html"), "text");
  assert.equal(classifyViewer("application/pdf", "evil.html"), "text");
  assert.equal(classifyViewer("text/html", "evil.pdf"), "text"); // dangerous mime wins over pdf ext
  assert.equal(classifyViewer("image/svg+xml", "icon.svg"), "text");
  assert.equal(classifyViewer("image/png", "script.js"), "text");
  assert.equal(classifyViewer("application/xml", "data.xml"), "text");
  assert.equal(isSourceKind(classifyViewer("text/html", "a.html")), true);
});

test("pdf classification forces pdf blob mime", () => {
  assert.equal(classifyViewer("application/pdf", "report.pdf"), "pdf");
  assert.equal(classifyViewer("application/octet-stream", "report.pdf"), "pdf");
  assert.equal(safeBlobMime("text/html", "report.pdf", "pdf"), "application/pdf");
});

test("raster images classify as image with a raster mime only", () => {
  assert.equal(classifyViewer("image/png", "a.png"), "image");
  assert.equal(classifyViewer("image/svg+xml", "a.png"), "text"); // svg mime never reaches img
  assert.equal(safeBlobMime("image/svg+xml", "a.svg", "image"), "image/png");
  assert.equal(safeBlobMime("image/jpeg", "a.jpg", "image"), "image/jpeg");
});

test("media, text and unknown kinds", () => {
  assert.equal(classifyViewer("video/mp4", "a.mp4"), "video");
  assert.equal(classifyViewer("audio/mpeg", "a.mp3"), "audio");
  assert.equal(classifyViewer("text/plain", "a.txt"), "text");
  assert.equal(classifyViewer("application/json", "a.json"), "text");
  assert.equal(classifyViewer("application/zip", "a.zip"), "download");
  assert.equal(classifyViewer(null, "a.bin"), "download");
  assert.equal(safeBlobMime("text/html", "a.zip", "download"), "application/octet-stream");
});

test("mime parameters are stripped before matching", () => {
  assert.equal(classifyViewer("text/html; charset=utf-8", "a.txt"), "text");
  assert.equal(classifyViewer("application/pdf; x=1", "a.pdf"), "pdf");
});
