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

  it("renders relationship sections and action buttons without poster preview", async () => {
    const page = await ResultPage({
      searchParams: Promise.resolve({ code: "FVWD" }),
    });

    render(page);

    expect(screen.getByText("与你相似的人格")).toBeInTheDocument();
    expect(screen.getByText("与你反面的人格")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "生成档案海报" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "重新测试" })).toBeInTheDocument();
    expect(screen.queryByText("学院秘档预览")).not.toBeInTheDocument();
    const exportNode = document.getElementById("drti-poster-export");
    expect(exportNode).not.toBeNull();
    expect(exportNode?.parentElement).toHaveClass("left-[-12000px]");
    expect(exportNode?.parentElement).toHaveClass("overflow-hidden");
    expect(exportNode?.parentElement).toHaveClass("h-[1080px]");
    expect(exportNode?.parentElement).toHaveClass("w-[720px]");
    expect(screen.getAllByText("学院倾向").length).toBeGreaterThan(0);
    expect(screen.getAllByText("社交风格").length).toBeGreaterThan(0);
    expect(screen.getAllByText("情感模式").length).toBeGreaterThan(0);
    expect(screen.getAllByText("代表言灵").length).toBeGreaterThan(0);
    expect(screen.getAllByText("人格锚点").length).toBeGreaterThan(0);
    expect(screen.getAllByText("档案型号").length).toBeGreaterThan(0);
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
