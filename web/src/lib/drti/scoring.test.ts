import { describe, expect, it } from "vitest";

import { calculateResult, createEmptyScoreMap } from "./scoring";

describe("scoring", () => {
  it("starts every dimension at zero", () => {
    expect(createEmptyScoreMap()).toEqual({
      F: 0,
      T: 0,
      C: 0,
      V: 0,
      O: 0,
      W: 0,
      B: 0,
      D: 0,
    });
  });

  it("calculates the expected result code for a full answer sheet", () => {
    const answers = {
      1: "B",
      2: "B",
      3: "B",
      4: "B",
      5: "B",
      6: "B",
      7: "B",
      8: "B",
      9: "B",
      10: "B",
      11: "B",
      12: "B",
      13: "D",
      14: "D",
      15: "D",
      16: "D",
      17: "D",
      18: "D",
      19: "D",
      20: "D",
      21: "D",
      22: "D",
      23: "D",
      24: "D",
    } as const;

    const result = calculateResult(answers);

    expect(result.code).toBe("FVWD");
    expect(result.scores.F).toBeGreaterThan(result.scores.T);
    expect(result.scores.V).toBeGreaterThan(result.scores.C);
    expect(result.scores.W).toBeGreaterThan(result.scores.O);
    expect(result.scores.D).toBeGreaterThan(result.scores.B);
  });
});
