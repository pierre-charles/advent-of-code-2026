# Advent of Code 2026

My solutions to [Advent of Code 2026](https://adventofcode.com/2026) in TypeScript. This year has 12 days.

| Day | Puzzle | Stars |
| --- | --- | --- |
| 1 | [Dusty Shed](https://adventofcode.com/2026/day/1) | ⭐⭐ |
| 2 | [Fulminating Farmland](https://adventofcode.com/2026/day/2) | ⭐⭐ |

## Setup

You only need [pnpm](https://pnpm.io) 12. It installs the pinned Node version (26.14.0) for you.

```sh
pnpm install
```

There's no build step. Node runs the `.ts` files directly and `tsc` is only used for type checks.

## Running

Each `dayNN` folder has a `solution.ts` (exporting `part1` and `part2`) and a `solution.test.ts` with the examples from the puzzle.

```sh
pnpm test                       # run every test
pnpm test:watch                 # rerun tests on save
pnpm solve day01/solution.ts    # print the answers for day01/input.txt
pnpm dev day01/solution.ts      # same, rerun on save
pnpm typecheck
```

Puzzle inputs and puzzle text aren't in the repo, because Advent of Code asks people not to share them. To run a day, save your own input from the puzzle page as `dayNN/input.txt`.
