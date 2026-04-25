"use client";

import { useState } from "react";
import { toPng } from "html-to-image";

import { buildPosterFileName } from "@/lib/drti/poster";

export function PosterActions({ code }: { code: string }) {
  const [error, setError] = useState<string | null>(null);

  async function handleGeneratePoster() {
    const node = document.getElementById("drti-poster");

    if (!node) {
      setError("海报节点未找到，请稍后重试。");
      return;
    }

    try {
      const dataUrl = await toPng(node, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = buildPosterFileName(code);
      link.click();
      setError(null);
    } catch {
      setError("海报生成失败，请稍后重试。");
    }
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        className="h-12 w-full border border-amber-500 bg-amber-500/10 text-sm font-medium text-amber-100"
        onClick={handleGeneratePoster}
      >
        生成档案海报
      </button>
      {error ? <p className="text-sm text-rose-300">{error}</p> : null}
    </div>
  );
}
