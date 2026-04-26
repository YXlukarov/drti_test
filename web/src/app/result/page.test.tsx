import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { mockUseSearchParams } = vi.hoisted(() => ({
  mockUseSearchParams: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useSearchParams: mockUseSearchParams,
}));

import ResultPage from "./page";

describe("ResultPage", () => {
  beforeEach(() => {
    mockUseSearchParams.mockReset();
  });

  it("renders the result header when a completed result is available", async () => {
    mockUseSearchParams.mockReturnValue(new URLSearchParams("code=FVWD"));

    render(<ResultPage />);

    expect(screen.getAllByText("你的龙族人格是").length).toBeGreaterThan(0);
    expect(screen.getAllByText("路鸣泽").length).toBeGreaterThan(0);
    expect(screen.getAllByText("FVWD - 命运操盘手").length).toBeGreaterThan(0);
  });

  it("renders relationship sections and action buttons without poster preview", async () => {
    mockUseSearchParams.mockReturnValue(new URLSearchParams("code=FVWD"));

    render(<ResultPage />);

    expect(screen.getByText("与你相似的人格")).toBeInTheDocument();
    expect(screen.getByText("与你反面的人格")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "生成档案海报" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "重新测试" })).toBeInTheDocument();
    expect(
      screen.getByText("龙族人格测试仅为社区同人创作，不涉及任何盈利，仅供娱乐"),
    ).toBeInTheDocument();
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
    mockUseSearchParams.mockReturnValue(new URLSearchParams("code=__proto__"));

    render(<ResultPage />);

    expect(screen.getByText("请先完成测试。")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "返回测试" })).toHaveAttribute(
      "href",
      "/test",
    );
  });
});
