import { questions, resultTypeByCode } from "@/data/drti";
import type { DimensionLetter, TypeCode } from "@/types/drti";

export type AnswerMap = Partial<Record<number, "A" | "B" | "C" | "D">>;
export type ScoreMap = Record<DimensionLetter, number>;

const tieBreakers = {
  FT: "T",
  CV: "V",
  OW: "W",
  BD: "D",
} as const;

export function createEmptyScoreMap(): ScoreMap {
  return {
    F: 0,
    T: 0,
    C: 0,
    V: 0,
    O: 0,
    W: 0,
    B: 0,
    D: 0,
  };
}

export function calculateResult(answers: AnswerMap) {
  const scores = createEmptyScoreMap();

  for (const question of questions) {
    const optionId = answers[question.id];
    const option = question.options.find((item) => item.id === optionId);

    if (!option) {
      continue;
    }

    option.scores.forEach((letter) => {
      scores[letter] += 1;
    });
  }

  const code = [
    scores.F === scores.T ? tieBreakers.FT : scores.F > scores.T ? "F" : "T",
    scores.C === scores.V ? tieBreakers.CV : scores.C > scores.V ? "C" : "V",
    scores.O === scores.W ? tieBreakers.OW : scores.O > scores.W ? "O" : "W",
    scores.B === scores.D ? tieBreakers.BD : scores.B > scores.D ? "B" : "D",
  ].join("") as TypeCode;

  return {
    code,
    scores,
    resultType: resultTypeByCode[code],
  };
}
