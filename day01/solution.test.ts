import { test } from "node:test";
import assert from "node:assert/strict";
import { part1, part2 } from "./solution.ts";

const example = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

test("part 1 example", () => {
  assert.equal(part1(example), 186276);
});

test("part 2 example", () => {
  assert.equal(part2(example), 193050);
});
