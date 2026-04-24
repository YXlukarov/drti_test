import type { AnswerMap } from "./scoring";

const STORAGE_KEY = "drti-session";

export interface DrtiSession {
  answers: AnswerMap;
  currentQuestionId: number;
}

export function loadSession(): DrtiSession | null {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as DrtiSession;
  } catch {
    return null;
  }
}

export function saveSession(session: DrtiSession) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearSession() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(STORAGE_KEY);
}
