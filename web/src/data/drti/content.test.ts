import { describe, expect, it } from "vitest";

import { dimensions, posterCopyByType, questions, resultTypes } from "./index";

describe("DRTI content", () => {
  it("contains the expected amount of source content", () => {
    expect(dimensions).toHaveLength(4);
    expect(questions).toHaveLength(24);
    expect(resultTypes).toHaveLength(16);
    expect(Object.keys(posterCopyByType)).toHaveLength(16);
  });

  it("gives every question four options", () => {
    expect(questions.every((question) => question.options.length === 4)).toBe(
      true,
    );
  });

  it("gives every result type a quote and exactly three related types", () => {
    expect(
      resultTypes.every(
        (result) =>
          result.representativeQuote.length > 0 &&
          result.similarTypes.length === 3 &&
          result.oppositeTypes.length === 3,
      ),
    ).toBe(true);
  });

  it("only references valid type codes in related type lists", () => {
    const codes = new Set(resultTypes.map((result) => result.code));

    expect(
      resultTypes.every((result) =>
        [...result.similarTypes, ...result.oppositeTypes].every((code) =>
          codes.has(code),
        ),
      ),
    ).toBe(true);
  });
});
