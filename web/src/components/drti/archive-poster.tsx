import { posterCopyByType } from "@/data/drti";
import type { ResultTypeDefinition } from "@/types/drti";

export function ArchivePoster({ result }: { result: ResultTypeDefinition }) {
  return (
    <article
      id="drti-poster"
      className="mx-auto w-full max-w-[360px] border border-amber-500/40 bg-slate-950 p-6 text-zinc-100"
    >
      <div className="border-b border-zinc-800 pb-6">
        <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">
          DRTI // Cassell Archive
        </p>
        <p className="mt-2 text-xs uppercase tracking-[0.3em] text-zinc-500">
          Dragon Raja Type Indicator
        </p>
      </div>
      <div className="py-10">
        <p className="text-sm uppercase tracking-[0.45em] text-amber-300">
          {result.code}
        </p>
        <h2 className="mt-3 text-3xl font-semibold">{result.name}</h2>
        <p className="mt-4 text-sm leading-7 text-zinc-300">{result.tagline}</p>
      </div>
      <div className="border-t border-zinc-800 pt-6">
        <p className="text-sm leading-7 text-zinc-200">
          {posterCopyByType[result.code]}
        </p>
      </div>
    </article>
  );
}
