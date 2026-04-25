import Link from "next/link";

import { ArchivePoster } from "@/components/drti/archive-poster";
import { PosterActions } from "@/components/drti/poster-actions";
import { ResultDetails } from "@/components/drti/result-details";
import { ResultHero } from "@/components/drti/result-hero";
import { resultTypeByCode } from "@/data/drti";

export default async function ResultPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const { code = "" } = await searchParams;
  const result = Object.hasOwn(resultTypeByCode, code)
    ? resultTypeByCode[code as keyof typeof resultTypeByCode]
    : null;

  if (!result) {
    return (
      <main className="min-h-screen bg-slate-950 px-6 py-12 text-zinc-100">
        <div className="mx-auto max-w-md border border-zinc-800 bg-slate-900/80 p-6">
          <p className="text-sm text-zinc-300">请先完成测试。</p>
          <Link
            href="/test"
            className="mt-4 inline-flex h-11 items-center justify-center border border-amber-500 px-4 text-sm text-amber-100"
          >
            返回测试
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-zinc-100">
      <div className="mx-auto max-w-3xl space-y-8">
        <ResultHero result={result} />
        <ResultDetails result={result} />
        <ArchivePoster result={result} />
        <PosterActions code={result.code} />
        <Link
          href="/test"
          className="inline-flex h-11 items-center justify-center border border-zinc-700 px-4 text-sm text-zinc-200"
        >
          重新测试
        </Link>
      </div>
    </main>
  );
}
