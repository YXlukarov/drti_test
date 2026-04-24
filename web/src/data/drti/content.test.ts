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
});
