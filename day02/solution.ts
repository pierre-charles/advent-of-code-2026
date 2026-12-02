import { readFileSync } from "node:fs";

const colours = "roygbv";
type Letter = "r" | "o" | "y" | "g" | "b" | "v";

function oneMove(from: Letter, to: Letter): number {
  const fromIndex = colours.indexOf(from);
  const toIndex = colours.indexOf(to);
  const distance = toIndex - fromIndex;

  if (distance <= 0) {
    return distance + colours.length;
  }

  return distance;
}

function getNextLetter(
  current: Letter,
  remaining: ReadonlyMap<Letter, number>,
): Letter {
  let bestLetter: Letter | undefined;
  let bestDistance = 0;

  for (const [candidate, count] of remaining) {
    if (count === 0) {
      continue;
    }

    const distance = oneMove(current, candidate);
    if (distance > bestDistance) {
      bestDistance = distance;
      bestLetter = candidate;
    }
  }

  if (!bestLetter) {
    throw new Error("No letters left");
  }

  return bestLetter;
}

export function part1(input: string): number {
  const cleanedInput = input.trim();
  let currentPosition: Letter = "r";
  let totalMoves = 0;

  cleanedInput.split("").forEach((letter) => {
    totalMoves += oneMove(currentPosition, letter as Letter);
    currentPosition = letter as Letter;
  });

  return totalMoves;
}

export function part2(input: string): number {
  const cleanedInput = input.trim().split("") as Letter[];

  const remaining = new Map<Letter, number>();
  for (const letter of cleanedInput) {
    remaining.set(letter, (remaining.get(letter) ?? 0) + 1);
  }

  let currentPosition: Letter = "r";
  let totalMoves = 0;

  for (let move = 0; move < cleanedInput.length; move++) {
    const next = getNextLetter(currentPosition, remaining);
    totalMoves += oneMove(currentPosition, next);
    remaining.set(next, (remaining.get(next) ?? 0) - 1);
    currentPosition = next;
  }

  return totalMoves;
}

if (import.meta.main) {
  const input = readFileSync(new URL("input.txt", import.meta.url), "utf8");
  console.log("Part 1:", part1(input));
  console.log("Part 2:", part2(input));
}
