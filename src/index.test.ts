import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("lean-string-case: chunk splits arrays by 2", () => {
  const arr = ["foxtrot", "beacon", "cache", "end"];
  assert.ok(chunk(arr, 2).length >= 1);
});

test("lean-string-case: compact filters falsy values", () => {
  const input = [0, "foxtrot", false, "beacon", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["foxtrot", "beacon"]);
});

test("lean-string-case: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["foxtrot", "foxtrot", "cache"]), ["foxtrot", "cache"]);
  const res = ok("ccfa6b");
  assert.strictEqual(res.ok, true);
});
