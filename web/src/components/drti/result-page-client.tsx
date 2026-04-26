"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { ArchivePoster } from "@/components/drti/archive-poster";
import { PosterActions } from "@/components/drti/poster-actions";
import { RelatedTypes } from "@/components/drti/related-types";
import { ResultDetails } from "@/components/drti/result-details";
import { ResultHero } from "@/components/drti/result-hero";
import { resultTypeByCode } from "@/data/drti";

function LoadingState() {
  return (
    <main className="page-reveal min-h-screen px-6 py-12 text-zinc-100">
      <div className="ritual-panel mx-auto max-w-md px-6 py-6">
        <p className="text-base leading-7 text-zinc-200">正在调取学院档案...</p>
      </div>
    </main>
  );
}

function EmptyState() {
  return (
    <main className="page-reveal min-h-screen px-6 py-12 text-zinc-100">
      <div className="ritual-panel mx-auto max-w-md px-6 py-6">
        <p className="text-base leading-7 text-zinc-200">请先完成测试。</p>
        <Link
          href="/test"
          className="mt-5 inline-flex h-12 items-center justify-center border border-[color:var(--gold)] px-4 text-base font-medium text-[color:var(--gold-bright)]"
        >
          返回测试
        </Link>
      </div>
    </main>
  );
}

export function ResultPageClient() {
  const searchParams = useSearchParams();
  const code = searchParams.get("code") ?? "";
  const result = Object.prototype.hasOwnProperty.call(resultTypeByCode, code)
    ? resultTypeByCode[code as keyof typeof resultTypeByCode]
    : null;

  if (!searchParams) {
    return <LoadingState />;
  }

  if (!result) {
    return <EmptyState />;
  }

  return (
    <main className="page-reveal min-h-screen px-6 py-10 text-zinc-100 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-4xl space-y-8">
        <ResultHero result={result} />
        <ResultDetails result={result} />
        <RelatedTypes title="与你相似的人格" codes={result.similarTypes} />
        <RelatedTypes title="与你反面的人格" codes={result.oppositeTypes} />
        <ArchivePoster result={result} />
        <section className="ritual-panel panel-tree-top rounded-[1.6rem] px-4 py-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <PosterActions code={result.code} className="sm:col-span-1" />
            <Link
              href="/test"
              className="inline-flex h-14 items-center justify-center rounded-[1.2rem] border border-zinc-700 bg-[rgba(10,12,19,0.9)] px-4 text-base text-zinc-200"
            >
              重新测试
            </Link>
          </div>
          <p className="mt-4 text-center text-xs leading-6 text-zinc-500 sm:text-sm">
            龙族人格测试仅为社区同人创作，不涉及任何盈利，仅供娱乐
          </p>
        </section>
      </div>
    </main>
  );
}
