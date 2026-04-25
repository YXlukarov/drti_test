import Link from "next/link";

import { ArchivePoster } from "@/components/drti/archive-poster";
import { PosterActions } from "@/components/drti/poster-actions";
import { RelatedTypes } from "@/components/drti/related-types";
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

  return (
    <main className="page-reveal min-h-screen px-6 py-10 text-zinc-100 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-4xl space-y-8">
        <ResultHero result={result} />
        <ResultDetails result={result} />
        <RelatedTypes title="与你相似的人格" codes={result.similarTypes} />
        <RelatedTypes title="与你反面的人格" codes={result.oppositeTypes} />
        <ArchivePoster result={result} />
        <PosterActions code={result.code} />
        <Link
          href="/test"
          className="inline-flex h-12 items-center justify-center rounded-[1.2rem] border border-zinc-700 px-4 text-base text-zinc-200"
        >
          重新测试
        </Link>
      </div>
    </main>
  );
}
