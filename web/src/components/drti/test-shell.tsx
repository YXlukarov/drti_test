"use client";

import { useEffect, useMemo, useRef, useState } from "react";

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

const AUTO_ADVANCE_DELAY_MS = 180;

export function TestShell({
  onComplete,
}: {
  onComplete?: (code: string) => void;
}) {
  const [currentQuestionId, setCurrentQuestionId] = useState(1);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [isRestored, setIsRestored] = useState(false);
  const advanceTimerRef = useRef<number | null>(null);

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

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  const question = useMemo(
    () => questions.find((item) => item.id === currentQuestionId) ?? questions[0],
    [currentQuestionId],
  );

  const selected = answers[currentQuestionId];
  const isLastQuestion = currentQuestionId === questions.length;

  if (!isRestored) {
    return (
      <main className="page-reveal min-h-screen px-6 py-8 text-zinc-100 sm:px-8">
        <section className="ritual-panel mx-auto flex min-h-[calc(100vh-4rem)] max-w-xl items-center justify-center px-6 text-base text-zinc-300">
          正在读取学院档案...
        </section>
      </main>
    );
  }

  function clearPendingAdvance() {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }

  function handleNext() {
    if (!selected) {
      return;
    }

    clearPendingAdvance();

    if (isLastQuestion) {
      const result = calculateResult(answers);
      clearSession();
      onComplete?.(result.code);
      return;
    }

    setCurrentQuestionId(getNextQuestionId(currentQuestionId));
  }

  function handleSelect(optionId: "A" | "B" | "C" | "D") {
    clearPendingAdvance();

    setAnswers((previous) => ({
      ...previous,
      [question.id]: optionId,
    }));

    if (isLastQuestion) {
      return;
    }

    advanceTimerRef.current = window.setTimeout(() => {
      setCurrentQuestionId((value) => getNextQuestionId(value));
      advanceTimerRef.current = null;
    }, AUTO_ADVANCE_DELAY_MS);
  }

  return (
    <main className="page-reveal min-h-screen px-6 py-8 text-zinc-100 sm:px-8">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-xl flex-col">
        <div className="ritual-panel px-5 py-5 sm:px-6">
          <div className="flex items-center justify-between gap-3 text-sm tracking-[0.28em] text-zinc-400 uppercase">
            <span className="ritual-display">Question {question.id.toString().padStart(2, "0")}</span>
            <span className="text-xs tracking-[0.24em] text-zinc-500">
              {question.id} / {questions.length}
            </span>
          </div>
          <div className="mt-4">
            <ProgressBar current={question.id} total={questions.length} />
          </div>
        </div>

        <div className="mt-5 ritual-panel px-5 py-7 sm:px-6 sm:py-8">
          <div key={question.id} className="question-shift">
            <p className="ritual-display text-xs tracking-[0.38em] text-[color:var(--gold-bright)]/72">
              龙血问卷 / 当前题组 {question.module}
            </p>
            <h1 className="mt-5 text-[1.9rem] font-semibold leading-[1.35] text-zinc-50 sm:text-[2.15rem]">
              {question.prompt}
            </h1>
            <p className="mt-4 text-[1.02rem] leading-8 text-zinc-300 sm:text-lg">
              选中后会自动进入下一题，最后一题需要手动确认结果。
            </p>

            <div className="mt-6 space-y-2.5">
              {question.options.map((option) => (
                <AnswerOption
                  key={option.id}
                  id={option.id}
                  text={option.text}
                  selected={selected === option.id}
                  onSelect={() => handleSelect(option.id)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 mt-6 flex gap-3 bg-[linear-gradient(180deg,rgba(8,10,16,0),rgba(8,10,16,0.98)_30%)] py-4 backdrop-blur-sm">
          <button
            type="button"
            className="h-14 flex-1 rounded-[1.1rem] border border-zinc-800 bg-[rgba(10,12,19,0.88)] text-base text-zinc-200 disabled:opacity-45"
            disabled={currentQuestionId === 1}
            onClick={() => {
              clearPendingAdvance();
              setCurrentQuestionId(getPreviousQuestionId(currentQuestionId));
            }}
          >
            上一题
          </button>
          <button
            type="button"
            className="h-14 flex-1 rounded-[1.1rem] border border-[color:var(--gold)] bg-[color:var(--blood-soft)] text-base font-semibold text-[color:var(--gold-bright)] disabled:cursor-not-allowed disabled:border-zinc-800 disabled:bg-[rgba(10,12,19,0.88)] disabled:text-zinc-500"
            disabled={!isQuestionAnswered(answers, currentQuestionId)}
            onClick={handleNext}
          >
            {isLastQuestion ? "查看结果" : "下一题"}
          </button>
        </div>
      </section>
    </main>
  );
}
