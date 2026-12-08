import { test } from "node:test";
import assert from "node:assert/strict";
import { localePath, stripLocale, toLatinDigits, isLocale } from "./config.ts";

test("localePath keeps English unprefixed and prefixes Arabic", () => {
  assert.equal(localePath("en", "/courts"), "/courts");
  assert.equal(localePath("ar", "/"), "/ar");
  assert.equal(localePath("ar", "/book?court=padel-a"), "/ar/book?court=padel-a");
});

test("stripLocale removes only a whole locale segment", () => {
  assert.equal(stripLocale("/ar"), "/");
  assert.equal(stripLocale("/ar/courts"), "/courts");
  assert.equal(stripLocale("/en/courts"), "/courts");
  assert.equal(stripLocale("/arena"), "/arena");
  assert.equal(stripLocale("/"), "/");
});

test("toLatinDigits converts Arabic keyboard digits", () => {
  assert.equal(toLatinDigits("٠١٢٣٤٥٦٧٨٩"), "0123456789");
  assert.equal(toLatinDigits("۴۲ a7"), "42 a7");
});

test("isLocale", () => {
  assert.ok(isLocale("ar"));
  assert.ok(!isLocale("courts"));
});
