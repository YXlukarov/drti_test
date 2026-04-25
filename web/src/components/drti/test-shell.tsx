"use client";

import { useEffect, useMemo, useState } from "react";

import { questions } from "@/data/drti";
import { calculateResult, type AnswerMap } from "@/lib/drti/scoring";
import {
  getNextQuestionId,
  getPreviousQuestionId,
  isQuestionAnswered,
} from "@/lib/drti/session";
import { clearSession, loadSession, saveSession } from "@/lib/drti/storage";

import { AnswerOption } from "./answer-option";
import { ProgressBar } from "./progress-bar";

export function TestShell({
  onComplete,
}: {
  onComplete?: (code: string) => void;
}) {
  const [currentQuestionId, setCurrentQuestionId] = useState(1);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [isRestored, setIsRestored] = useState(false);

  useEffect(() => {
    const session = loadSession();

    if (session) {
      setAnswers(session.answers);
      setCurrentQuestionId(
        Math.min(Math.max(session.currentQuestionId, 1), questions.length),
      );
    }

    setIsRestored(true);
  }, []);

  useEffect(() => {
    if (!isRestored) {
      return;
    }

    saveSession({ answers, currentQuestionId });
  }, [answers, currentQuestionId, isRestored]);

  const question = useMemo(
    () => questions.find((item) => item.id === currentQuestionId) ?? questions[0],
    [currentQuestionId],
  );

  const selected = answers[currentQuestionId];

  if (!isRestored) {
    return (
      <main className="min-h-screen bg-slate-950 px-6 py-8 text-zinc-100">
        <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md items-center justify-center border border-[color:var(--gold)]/20 bg-[color:var(--panel)] px-6 text-sm text-zinc-400 backdrop-blur-sm">
          正在读取学院档案...
        </section>
      </main>
    );
  }

  function handleNext() {
    if (!selected) {
      return;
    }

    if (currentQuestionId === questions.length) {
      const result = calculateResult(answers);
      clearSession();
      onComplete?.(result.code);
      return;
    }

    setCurrentQuestionId(getNextQuestionId(currentQuestionId));
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-8 text-zinc-100">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-zinc-400">
          <span>Question {question.id.toString().padStart(2, "0")}</span>
          <span>
            {question.id} / {questions.length}
          </span>
        </div>
        <div className="mt-4">
          <ProgressBar current={question.id} total={questions.length} />
        </div>

        <div className="mt-8 flex-1">
          <h1 className="text-2xl font-semibold leading-10">{question.prompt}</h1>
          <div className="mt-8 space-y-3">
            {question.options.map((option) => (
              <AnswerOption
                key={option.id}
                id={option.id}
                text={option.text}
                selected={selected === option.id}
                onSelect={() =>
                  setAnswers((previous) => ({
                    ...previous,
                    [question.id]: option.id,
                  }))
                }
              />
            ))}
          </div>
        </div>

        <div className="sticky bottom-0 mt-8 flex gap-3 bg-slate-950/95 py-4 backdrop-blur-sm">
          <button
            type="button"
            className="h-12 flex-1 border border-zinc-800 text-sm text-zinc-300 disabled:opacity-50"
            disabled={currentQuestionId === 1}
            onClick={() => setCurrentQuestionId(getPreviousQuestionId(currentQuestionId))}
          >
            上一题
          </button>
          <button
            type="button"
            className="h-12 flex-1 border border-amber-500 bg-amber-500/10 text-sm text-amber-100 disabled:cursor-not-allowed disabled:border-zinc-800 disabled:bg-transparent disabled:text-zinc-500"
            disabled={!isQuestionAnswered(answers, currentQuestionId)}
            onClick={handleNext}
          >
            {currentQuestionId === questions.length ? "查看结果" : "下一题"}
          </button>
        </div>
      </section>
    </main>
  );
}
