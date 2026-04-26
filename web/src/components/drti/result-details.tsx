import type { ResultTypeDefinition } from "@/types/drti";

export function ResultDetails({ result }: { result: ResultTypeDefinition }) {
  return (
    <section className="space-y-6">
      <div className="ritual-panel panel-tree px-6 py-6 sm:px-8">
        <p className="ritual-display text-xs tracking-[0.34em] text-[color:var(--gold-bright)]/74">
          Persona Brief
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-zinc-50">人格侧写</h2>
        <div className="mt-4 space-y-4 text-base leading-8 text-zinc-200">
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
          <div key={label} className="ritual-panel panel-tree-top rounded-[1.6rem] px-5 py-4">
            <dt className="ritual-display text-xs tracking-[0.34em] text-[color:var(--gold-bright)]/72">
              {label}
            </dt>
            <dd className="mt-3 text-base leading-7 text-zinc-100">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
