import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ResultPage from "./page";

describe("ResultPage", () => {
  it("renders the result header when a completed result is available", async () => {
    const page = await ResultPage({
      searchParams: Promise.resolve({ code: "FVWD" }),
    });

    render(page);

    expect(screen.getAllByText("你的龙族人格是").length).toBeGreaterThan(0);
    expect(screen.getAllByText("路鸣泽").length).toBeGreaterThan(0);
    expect(screen.getAllByText("FVWD - 命运操盘手").length).toBeGreaterThan(0);
  });

  it("renders the relationship sections and 9:16 poster preview copy", async () => {
    const page = await ResultPage({
      searchParams: Promise.resolve({ code: "FVWD" }),
    });

    render(page);

    expect(screen.getByText("与你相似的人格")).toBeInTheDocument();
    expect(screen.getByText("与你反面的人格")).toBeInTheDocument();
    expect(screen.getByText("学院秘档预览")).toBeInTheDocument();
    expect(screen.getByText("一键生成 9:16 竖版分享图")).toBeInTheDocument();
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
