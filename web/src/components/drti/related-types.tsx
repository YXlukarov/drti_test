import Link from "next/link";

import { resultTypeByCode } from "@/data/drti";
import type { TypeCode } from "@/types/drti";

export function RelatedTypes({
  title,
  codes,
}: {
  title: string;
  codes: TypeCode[];
}) {
  return (
    <section className="space-y-4">
      <div className="space-y-2">
        <p className="ritual-display text-xs tracking-[0.36em] text-[color:var(--gold-bright)]/74">
          Kindred Signal
        </p>
        <h2 className="text-2xl font-semibold text-zinc-50">{title}</h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {codes.map((code) => {
          const related = resultTypeByCode[code];

          return (
            <Link
              key={code}
              href={`/result?code=${code}`}
              className="ritual-panel panel-tree block rounded-[1.75rem] px-5 py-5 hover:border-[color:var(--gold)]/70"
            >
              <p className="ritual-display text-sm font-bold tracking-[0.26em] text-[color:var(--gold-bright)]">
                {related.code}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-zinc-50">
                {related.name}
              </h3>
              <p className="mt-2 text-sm tracking-[0.22em] text-zinc-400">
                {related.representativeCharacter}
              </p>
              <p className="mt-4 text-sm leading-7 text-zinc-200">
                {related.tagline}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
