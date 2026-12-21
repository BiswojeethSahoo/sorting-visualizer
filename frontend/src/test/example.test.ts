import { describe, it, expect } from "vitest";
import { algorithms, AlgorithmName } from "@/lib/sortingAlgorithms";

const cases = [
  [],
  [3],
  [2, 1],
  [5, 4, 3, 2, 1],
  [1, 2, 3, 4, 5],
  [3, 1, 3, 2, 1],
];

describe("sorting algorithms", () => {
  for (const [, algorithm] of Object.entries(algorithms) as [AlgorithmName, (typeof algorithms)[AlgorithmName]][]) {
    it(`${algorithm.name} sorts edge cases correctly`, () => {
      for (const input of cases) {
        const steps = Array.from(algorithm.fn(input));
        const finalArray = steps.at(-1)?.array ?? input;
        expect(finalArray).toEqual([...input].sort((a, b) => a - b));
      }
    });
  }

  it("sorts duplicate-heavy and tiny arrays", () => {
    for (let size = 2; size <= 5; size++) {
      const input = Array.from({ length: size }, (_, index) => size - index % 3);
      for (const algorithm of Object.values(algorithms)) {
        const steps = Array.from(algorithm.fn(input));
        const finalArray = steps.at(-1)?.array ?? input;
        expect(finalArray).toEqual([...input].sort((a, b) => a - b));
      }
    }
  });
});
