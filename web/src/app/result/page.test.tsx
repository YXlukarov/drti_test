import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ResultPage from "./page";

describe("ResultPage", () => {
  it("renders the result header when a completed result is available", async () => {
    const page = await ResultPage({
      searchParams: Promise.resolve({ code: "FVWD" }),
    });

    render(page);

    expect(screen.getAllByText("FVWD").length).toBeGreaterThan(0);
    expect(screen.getAllByText("命运操盘手").length).toBeGreaterThan(0);
  });

  it("renders the new bilingual title block for a completed result", async () => {
    const page = await ResultPage({
      searchParams: Promise.resolve({ code: "FVWD" }),
    });

    render(page);

    expect(screen.getAllByText("Cassell Sealed Archive").length).toBeGreaterThan(0);
    expect(screen.getByText("人格型号")).toBeInTheDocument();
  });

  it("falls back to the test route when the code is not a known result type", async () => {
    const page = await ResultPage({
      searchParams: Promise.resolve({ code: "__proto__" }),
    });

    render(page);

    expect(screen.getByText("请先完成测试。")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "返回测试" })).toHaveAttribute(
      "href",
      "/test",
    );
  });
});
