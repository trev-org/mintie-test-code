import assert from "node:assert/strict";
import test from "node:test";
import { containsDuplicate } from "./solution.js";

test("detects a repeated value", () => {
  assert.equal(containsDuplicate([1, 2, 3, 1]), true);
});

test("returns false when every value is distinct", () => {
  assert.equal(containsDuplicate([1, 2, 3, 4]), false);
});

test("handles empty and single-element arrays", () => {
  assert.equal(containsDuplicate([]), false);
  assert.equal(containsDuplicate([7]), false);
});

test("handles negative values", () => {
  assert.equal(containsDuplicate([-1, 4, -1]), true);
});
