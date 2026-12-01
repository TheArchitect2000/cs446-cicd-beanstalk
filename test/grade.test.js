import { test } from "node:test";
import assert from "node:assert/strict";
import { letterGrade } from "../grade.js";

test("97 and above is an A+", () => {
  assert.equal(letterGrade(97), "A+");
  assert.equal(letterGrade(100), "A+");
});
test("90 to 96 is an A", () => {
  assert.equal(letterGrade(90), "A");
  assert.equal(letterGrade(96), "A");
});
test("80 to 89 is a B", () => {
  assert.equal(letterGrade(80), "B");
  assert.equal(letterGrade(89), "B");
});
test("below 60 is an F", () => {
  assert.equal(letterGrade(59), "F");
  assert.equal(letterGrade(0), "F");
});
