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

  it("uses non-empty prompts and unique option copy within each question", () => {
    expect(
      questions.every((question) => {
        const optionTexts = question.options.map((option) => option.text.trim());

        return (
          question.prompt.trim().length > 0 &&
          optionTexts.every((text) => text.length > 0) &&
          new Set(optionTexts).size === optionTexts.length
        );
      }),
    ).toBe(true);
  });

  it("mixes dragon-raja conflict scenes with study, daily life, and relationship contexts", () => {
    const mixedContextPrompts = questions.filter((question) =>
      /(教授|期末|作业|图书馆|社团|宿舍|课堂|群聊|周末|室友|喜欢的人)/.test(
        question.prompt,
      ),
    );

    expect(mixedContextPrompts.length).toBeGreaterThanOrEqual(8);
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
