import type { ResultTypeDefinition } from "@/types/drti";

export function ResultHero({ result }: { result: ResultTypeDefinition }) {
  return (
    <section className="ritual-panel panel-tree hero-reveal overflow-hidden px-6 py-8 text-center sm:px-8 sm:py-10">
      <p className="ritual-display text-xs tracking-[0.4em] text-[color:var(--gold-bright)]/78">
        Cassell Sealed Archive
      </p>
      <p className="mt-4 text-sm tracking-[0.24em] text-zinc-300">
        你的龙族人格是
      </p>

      <div className="mx-auto mt-5 max-w-3xl">
        <h1 className="text-[2.5rem] font-semibold leading-[1.06] text-zinc-50 sm:text-[3.5rem]">
          {result.representativeCharacter}
        </h1>
        <p className="mt-4 ritual-display text-[1.05rem] font-bold tracking-[0.18em] text-[color:var(--gold-bright)] sm:text-[1.22rem]">
          {result.code} - {result.name}
        </p>
        <p className="mt-4 text-base leading-8 text-zinc-200 sm:text-lg">
          {result.tagline}
        </p>
      </div>

      <div className="mx-auto mt-7 max-w-2xl">
        <div className="flex items-center gap-4 text-[color:var(--gold-bright)]/65">
          <span className="h-px flex-1 bg-[color:var(--line)]" />
          <span className="ritual-display text-xs tracking-[0.38em]">角色代表性台词</span>
          <span className="h-px flex-1 bg-[color:var(--line)]" />
        </div>
        <blockquote className="mt-5 text-lg leading-9 text-zinc-100 sm:text-[1.35rem] sm:leading-10">
          “{result.representativeQuote}”
        </blockquote>
        <div className="mt-5 flex items-center gap-4 text-[color:var(--gold-bright)]/65">
          <span className="h-px flex-1 bg-[color:var(--line)]" />
          <span className="ritual-display text-xs tracking-[0.38em]">核心气质</span>
          <span className="h-px flex-1 bg-[color:var(--line)]" />
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-3xl space-y-4 text-base leading-8 text-zinc-200 sm:text-[1.05rem]">
        {result.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
