import { test } from "vite-plus/test";
import assert from "node:assert/strict";
import { isSameCoreAlbum } from "../../backend/services/downloadJobs/deemixSearch.ts";

test("an album titled only with symbols matches itself", () => {
  for (const title of ["+", "=", "×", "÷", "−"]) {
    assert.equal(isSameCoreAlbum(title, title), true, title);
  }
  assert.equal(isSameCoreAlbum("÷ (Deluxe Edition)", "÷"), true);
});

test("symbol-only album titles match only the same symbols", () => {
  assert.equal(isSameCoreAlbum("÷", "×"), false);
  assert.equal(isSameCoreAlbum("+", "="), false);
  assert.equal(isSameCoreAlbum("÷", "Play"), false);
  assert.equal(isSameCoreAlbum("÷", ""), false);
  assert.equal(isSameCoreAlbum("", ""), false);
  assert.equal(isSameCoreAlbum(null, undefined), false);
});
