import { afterEach, describe, expect, it, vi } from "vitest";

import { clearSession, loadSession, saveSession } from "./storage";

describe("session storage", () => {
  afterEach(() => {
    clearSession();
    vi.restoreAllMocks();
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

  it("returns null for invalid session shapes", () => {
    window.localStorage.setItem(
      "drti-session",
      JSON.stringify({
        answers: { 1: "Z" },
        currentQuestionId: "two",
      }),
    );

    expect(loadSession()).toBeNull();
  });

  it("does not throw when window is unavailable", () => {
    vi.stubGlobal("window", undefined);

    expect(() => saveSession({ answers: { 1: "A" }, currentQuestionId: 1 })).not.toThrow();
    expect(() => clearSession()).not.toThrow();
    expect(loadSession()).toBeNull();
  });

  it("fails open when storage access throws", () => {
    const getItemSpy = vi
      .spyOn(Storage.prototype, "getItem")
      .mockImplementation(() => {
        throw new DOMException("blocked", "SecurityError");
      });
    const setItemSpy = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new DOMException("quota", "QuotaExceededError");
      });
    const removeItemSpy = vi
      .spyOn(Storage.prototype, "removeItem")
      .mockImplementation(() => {
        throw new DOMException("blocked", "SecurityError");
      });

    expect(loadSession()).toBeNull();
    expect(() =>
      saveSession({ answers: { 1: "A" }, currentQuestionId: 1 }),
    ).not.toThrow();
    expect(() => clearSession()).not.toThrow();

    expect(getItemSpy).toHaveBeenCalled();
    expect(setItemSpy).toHaveBeenCalled();
    expect(removeItemSpy).toHaveBeenCalled();
  });
});
