import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { TestShell } from "./test-shell";

describe("TestShell", () => {
  afterEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it("keeps the next action disabled until an answer is selected", async () => {
    const user = userEvent.setup();

    render(<TestShell />);

    const nextButton = screen.getByRole("button", { name: "下一题" });
    expect(nextButton).toBeDisabled();

    await user.click(
      screen.getByRole("button", {
        name: "选择 A：直接上前控场，让大家先听我的",
      }),
    );

    expect(nextButton).toBeEnabled();
  });

  it("restores an unfinished session before writing a new snapshot", async () => {
    const session = {
      answers: { 1: "B", 2: "D" },
      currentQuestionId: 2,
    };

    window.localStorage.setItem("drti-session", JSON.stringify(session));
    const setItemSpy = vi.spyOn(Storage.prototype, "setItem");

    render(<TestShell />);

    await waitFor(() => {
      expect(screen.getByText("2 / 24")).toBeInTheDocument();
    });

    const writes = setItemSpy.mock.calls.filter(([key]) => key === "drti-session");
    expect(writes[0]?.[1]).toBe(JSON.stringify(session));
  });

  it("keeps the navigation bar sticky near the bottom of the viewport", () => {
    render(<TestShell />);

    const nextButton = screen.getByRole("button", { name: "下一题" });

    expect(nextButton.parentElement).toHaveClass("sticky");
    expect(nextButton.parentElement).toHaveClass("bottom-0");
  });
});
