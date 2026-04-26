import { Suspense } from "react";

import { ResultPageClient } from "@/components/drti/result-page-client";

function ResultPageFallback() {
  return (
    <main className="page-reveal min-h-screen px-6 py-12 text-zinc-100">
      <div className="ritual-panel mx-auto max-w-md px-6 py-6">
        <p className="text-base leading-7 text-zinc-200">正在调取学院档案...</p>
      </div>
    </main>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={<ResultPageFallback />}>
      <ResultPageClient />
    </Suspense>
  );
}
