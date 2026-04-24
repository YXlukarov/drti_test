import { afterEach, describe, expect, it, vi } from "vitest";

import { clearSession, loadSession, saveSession } from "./storage";

describe("session storage", () => {
  afterEach(() => {
    clearSession();
    vi.unstubAllGlobals();
  });

  it("round-trips answers through localStorage", () => {
    const session = { answers: { 1: "A", 2: "B" }, currentQuestionId: 2 };

    saveSession(session);

    expect(loadSession()).toEqual(session);
  });

  it("clears saved session data", () => {
    saveSession({ answers: { 1: "A" }, currentQuestionId: 1 });
    clearSession();
    expect(loadSession()).toBeNull();
  });

  it("returns null for malformed storage payloads", () => {
    window.localStorage.setItem("drti-session", "{not-json}");

    expect(loadSession()).toBeNull();
  });

  it("does not throw when window is unavailable", () => {
    vi.stubGlobal("window", undefined);

    expect(() => saveSession({ answers: { 1: "A" }, currentQuestionId: 1 })).not.toThrow();
    expect(() => clearSession()).not.toThrow();
    expect(loadSession()).toBeNull();
  });
});
