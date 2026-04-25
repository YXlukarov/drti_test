import { questions } from "@/data/drti";

import type { AnswerMap } from "./scoring";

export function getNextQuestionId(currentQuestionId: number) {
  return Math.min(currentQuestionId + 1, questions.length);
}

export function getPreviousQuestionId(currentQuestionId: number) {
  return Math.max(currentQuestionId - 1, 1);
}

export function isQuestionAnswered(answers: AnswerMap, questionId: number) {
  return Boolean(answers[questionId]);
}

export function isComplete(answers: AnswerMap) {
  return questions.every((question) => Boolean(answers[question.id]));
}
