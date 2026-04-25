import type { ResultTypeDefinition } from "@/types/drti";

export function ResultDetails({ result }: { result: ResultTypeDefinition }) {
  return (
    <section className="space-y-6">
      <div className="border border-zinc-800 bg-slate-900/70 p-6">
        <h2 className="text-lg font-medium">人格侧写</h2>
        <div className="mt-4 space-y-4 text-sm leading-7 text-zinc-300">
          {result.fullDescription.split("\n\n").map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <dl className="grid gap-3 sm:grid-cols-2">
        {[
          ["代表人物", result.representativeCharacter],
          ["代表言灵", result.kotodama],
          ["学院倾向", result.academyTendency],
          ["社交风格", result.socialStyle],
          ["恋爱风格", result.romanceStyle],
        ].map(([label, value]) => (
          <div key={label} className="border border-zinc-800 bg-slate-900/70 p-4">
            <dt className="text-xs uppercase tracking-[0.3em] text-zinc-500">
              {label}
            </dt>
            <dd className="mt-2 text-sm leading-6 text-zinc-200">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
