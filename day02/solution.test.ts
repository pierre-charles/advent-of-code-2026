import { test } from "node:test";
import assert from "node:assert/strict";
import { part1, part2 } from "./solution.ts";

const examples: [program: string, distance: number][] = [
  ["obbvb", 16],
  ["roygbv", 11],
  ["vbgyor", 30],
  ["vvvvvv", 35],
];

for (const [program, distance] of examples) {
  test(`part 1: ${program} travels ${distance}`, () => {
    assert.equal(part1(program), distance);
  });
}

const part2Examples: [program: string, distance: number][] = [
  ["rybryb", 32],
  ["vrvbvg", 33],
  ["groovyyoyo", 55],
  ["roygbvroygbvroygbv", 103],
];

for (const [program, distance] of part2Examples) {
  test(`part 2: ${program} travels ${distance}`, () => {
    assert.equal(part2(program), distance);
  });
}
