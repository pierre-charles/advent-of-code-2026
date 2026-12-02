import { readFileSync } from "node:fs";

function getOccurrences(array: number[]): Map<number, number> {
  return array.reduce((accumulator, item) => {
    if (!accumulator.has(item)) {
      accumulator.set(item, 1);
      return accumulator;
    }

    accumulator.set(item, (accumulator.get(item) ?? 0) + 1);
    return accumulator;
  }, new Map<number, number>());
}

export function part1(input: string): number {
  const array = input
    .trim()
    .split("\n")
    .map((item) => Number(item));

  const occurrences = getOccurrences(array);

  const topThreeOccurrences = Array.from(occurrences.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .reduce((accumulator, [key]) => {
      return accumulator * key;
    }, 1);

  return topThreeOccurrences;
}

export function part2(input: string): number {
  const array = input
    .trim()
    .split("\n")
    .map((item) => Number(item));

  const occurrences = getOccurrences(array);

  const bottomThreeOccurrences = Array.from(occurrences.entries())
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .reduce((accumulator, [key]) => {
      return accumulator * key;
    }, 1);

  return bottomThreeOccurrences;
}

if (import.meta.main) {
  const input = readFileSync(new URL("input.txt", import.meta.url), "utf8");
  console.log("Part 1:", part1(input));
  console.log("Part 2:", part2(input));
}
