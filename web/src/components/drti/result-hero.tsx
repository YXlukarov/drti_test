import type { ResultTypeDefinition } from "@/types/drti";

export function ResultHero({ result }: { result: ResultTypeDefinition }) {
  return (
    <section
      className="ritual-panel hero-reveal overflow-hidden px-6 py-7 sm:px-8"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(14,18,28,0.92) 0%, rgba(8,10,16,0.88) 100%), url('/textures/gold-crack.svg'), url('/textures/blood-halo.svg')",
        backgroundSize: "cover, cover, cover",
        backgroundPosition: "center, center, center top",
      }}
    >
      <div className="flex flex-wrap items-center gap-3 text-[color:var(--gold-bright)]/76">
        <p className="ritual-display text-xs tracking-[0.4em]">Cassell Sealed Archive</p>
        <span className="h-px flex-1 min-w-10 bg-[color:var(--line)]" />
        <p className="text-sm tracking-[0.24em] text-zinc-300">人格型号</p>
      </div>

      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <p className="ritual-display text-[2.8rem] leading-none font-bold text-[color:var(--gold-bright)] sm:text-[4.2rem]">
            {result.code}
          </p>
        </div>
        <div className="min-w-0 lg:max-w-[52%]">
          <h1 className="text-[2rem] font-semibold leading-[1.2] text-zinc-50 sm:text-[2.4rem]">
            {result.name}
          </h1>
          <p className="mt-3 text-base leading-8 text-zinc-200 sm:text-lg">
            {result.tagline}
          </p>
        </div>
      </div>

      <div className="mt-7 space-y-4 text-base leading-8 text-zinc-200 sm:text-[1.05rem]">
        {result.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
