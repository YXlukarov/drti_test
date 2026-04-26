"use client";

import { useState } from "react";
import { toPng } from "html-to-image";

import { buildPosterFileName, DRTI_EXPORT_POSTER_ID } from "@/lib/drti/poster";

export function PosterActions({
  code,
  className = "",
}: {
  code: string;
  className?: string;
}) {
  const [error, setError] = useState<string | null>(null);

  async function handleGeneratePoster() {
    const node = document.getElementById(DRTI_EXPORT_POSTER_ID);

    if (!node) {
      setError("完整海报画布未找到，请稍后重试。");
      return;
    }

    try {
      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 1,
        backgroundColor: "#090b11",
      });
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = buildPosterFileName(code);
      link.click();
      setError(null);
    } catch {
      setError("海报生成失败，请稍后再试。");
    }
  }

  return (
    <div className={["space-y-3", className].join(" ").trim()}>
      <button
        type="button"
        className="h-14 w-full rounded-[1.2rem] border border-[color:var(--gold)] bg-[color:var(--blood-soft)] px-5 text-base font-semibold text-[color:var(--gold-bright)]"
        onClick={handleGeneratePoster}
      >
        生成档案海报
      </button>
      {error ? <p className="text-sm text-rose-300">{error}</p> : null}
    </div>
  );
}
