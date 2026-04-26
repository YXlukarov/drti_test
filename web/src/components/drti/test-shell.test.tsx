import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { TestShell } from "./test-shell";

describe("TestShell", () => {
  afterEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
    vi.useRealTimers();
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

  it("renders rounded answer cards with the option id and text in one row", () => {
    render(<TestShell />);

    const option = screen.getByRole("button", {
      name: "选择 A：直接上前控场，让大家先听我的",
    });

    expect(option.className).toContain("rounded");
    expect(option.querySelector(".flex")).not.toBeNull();
    expect(option.textContent).toContain("A直接上前控场，让大家先听我的");
  });

  it("renders options in a natural stack with fixed-height cards", () => {
    render(<TestShell />);

    const promptPanel = screen
      .getByText("龙血问卷 / 当前题组 A")
      .closest("div");
    const option = screen.getByRole("button", {
      name: "选择 A：直接上前控场，让大家先听我的",
    });

    const container = option.parentElement;
    expect(promptPanel?.className).not.toContain("flex-1");
    expect(container).toHaveClass("space-y-2.5");
    expect(option.className).toContain("min-h-[4.9rem]");
  });

  it("auto-advances after selecting an answer before question 24", async () => {
    vi.useFakeTimers();

    render(<TestShell />);

    act(() => {
      fireEvent.click(
        screen.getByRole("button", {
          name: "选择 A：直接上前控场，让大家先听我的",
        }),
      );
      vi.advanceTimersByTime(200);
    });

    expect(screen.getByText("2 / 24")).toBeInTheDocument();
  });

  it("keeps the final answer on question 24 until the user submits the result", async () => {
    vi.useFakeTimers();

    render(<TestShell />);

    for (let index = 1; index < 24; index += 1) {
      act(() => {
        fireEvent.click(
          screen.getAllByRole("button", {
            name: /选择 A：|选择 B：|选择 C：|选择 D：/,
          })[0],
        );
        vi.advanceTimersByTime(200);
      });
    }

    expect(screen.getByText("24 / 24")).toBeInTheDocument();

    act(() => {
      fireEvent.click(
        screen.getAllByRole("button", {
          name: /选择 A：|选择 B：|选择 C：|选择 D：/,
        })[0],
      );
      vi.advanceTimersByTime(200);
    });

    expect(screen.getByText("24 / 24")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "查看结果" })).toBeEnabled();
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

  it("lets users go back, change an answer, and auto-advance again", async () => {
    vi.useFakeTimers();
    const user = userEvent.setup();

    render(<TestShell />);

    act(() => {
      fireEvent.click(
        screen.getByRole("button", {
          name: "选择 A：直接上前控场，让大家先听我的",
        }),
      );
      vi.advanceTimersByTime(200);
    });

    expect(screen.getByText("2 / 24")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "上一题" }));
    expect(screen.getByText("1 / 24")).toBeInTheDocument();

    act(() => {
      fireEvent.click(
        screen.getByRole("button", {
          name: "选择 B：先不露面，绕到关键位置再出手",
        }),
      );
      vi.advanceTimersByTime(200);
    });

    expect(screen.getByText("2 / 24")).toBeInTheDocument();
  });
});
