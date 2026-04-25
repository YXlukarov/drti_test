import type { ResultTypeDefinition } from "@/types/drti";

export function ResultHero({ result }: { result: ResultTypeDefinition }) {
  return (
    <section className="border border-amber-500/40 bg-slate-900/80 p-6">
      <p className="text-xs uppercase tracking-[0.4em] text-amber-300">
        {result.code}
      </p>
      <h1 className="mt-3 text-3xl font-semibold">{result.name}</h1>
      <p className="mt-4 text-sm leading-7 text-zinc-300">{result.tagline}</p>
      <div className="mt-6 space-y-3 text-sm leading-7 text-zinc-200">
        {result.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
