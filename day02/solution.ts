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

export function part1(input: string): number {
  const cleanedInput = input.trim();
  let currentPosition: Letter = "r";
  let totalMoves = 0;

  cleanedInput.split("").forEach((letter) => {
    totalMoves += oneMove(currentPosition, letter as Letter);
    currentPosition = letter as Letter;
  });

  console.log(cleanedInput);

  return totalMoves;
}

export function part2(input: string): number {
  return 0;
}

if (import.meta.main) {
  const input = readFileSync(new URL("input.txt", import.meta.url), "utf8");
  console.log("Part 1:", part1(input));
  console.log("Part 2:", part2(input));
}
