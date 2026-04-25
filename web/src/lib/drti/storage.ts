import type { AnswerMap } from "./scoring";

const STORAGE_KEY = "drti-session";
const VALID_OPTIONS = new Set(["A", "B", "C", "D"]);

export interface DrtiSession {
  answers: AnswerMap;
  currentQuestionId: number;
}

function isAnswerMap(value: unknown): value is AnswerMap {
  if (!value || typeof value !== "object") {
    return false;
  }

  return Object.entries(value).every(([key, option]) => {
    const numericKey = Number(key);
    return Number.isInteger(numericKey) && VALID_OPTIONS.has(String(option));
  });
}

function isDrtiSession(value: unknown): value is DrtiSession {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<DrtiSession>;

  return (
    isAnswerMap(candidate.answers) &&
    typeof candidate.currentQuestionId === "number" &&
    Number.isInteger(candidate.currentQuestionId)
  );
}

export function loadSession(): DrtiSession | null {
  if (typeof window === "undefined") {
    return null;
  }

  let raw: string | null = null;

  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }

  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as unknown;
    return isDrtiSession(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveSession(session: DrtiSession) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage failures so the quiz can continue in restricted browsers.
  }
}

export function clearSession() {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage failures so cleanup doesn't break the result flow.
  }
}
