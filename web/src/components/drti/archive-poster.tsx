import { posterCopyByType } from "@/data/drti";
import { DRTI_EXPORT_POSTER_ID } from "@/lib/drti/poster";
import { withBasePath } from "@/lib/site";
import type { ResultTypeDefinition } from "@/types/drti";

const exportPosterStyle = {
  backgroundImage:
    `linear-gradient(180deg, rgba(7,8,12,0.94) 0%, rgba(7,9,14,0.9) 34%, rgba(7,8,12,0.92) 100%), url('${withBasePath("/textures/archive-poster-bg.svg")}')`,
  backgroundSize: "cover, cover",
  backgroundPosition: "center, center",
} as const;

const previewPosterStyle = {
  backgroundImage:
    `linear-gradient(180deg, rgba(8,11,18,0.98) 0%, rgba(8,11,18,0.96) 34%, rgba(8,11,18,0.95) 65%, rgba(8,11,18,0.96) 100%), url('${withBasePath("/textures/world-tree-lineart.png")}')`,
  backgroundSize: "cover, 108% auto",
  backgroundPosition: "center, center top",
} as const;

const archiveFields = (result: ResultTypeDefinition) => [
  ["学院倾向", result.academyTendency],
  ["社交风格", result.socialStyle],
  ["情感模式", result.romanceStyle],
  ["代表言灵", result.kotodama],
  ["人格锚点", result.representativeCharacter],
  ["档案型号", `${result.code} / ${result.name}`],
] as const;

function PosterBody({
  result,
  exportMode,
}: {
  result: ResultTypeDefinition;
  exportMode: boolean;
}) {
  return (
    <article
      id={exportMode ? DRTI_EXPORT_POSTER_ID : undefined}
      className={[
        "overflow-hidden border text-zinc-100",
        exportMode
          ? "h-[1080px] w-[720px] border-[color:var(--gold)]/24 bg-[color:var(--obsidian)] px-8 py-8"
          : "ritual-panel panel-tree-top mx-auto aspect-[9/16] w-full max-w-[320px] rounded-[2rem] px-6 py-7",
      ].join(" ")}
      style={exportMode ? exportPosterStyle : previewPosterStyle}
    >
      <section className="rounded-[1.85rem] border border-[color:var(--line)] bg-[linear-gradient(180deg,rgba(10,12,18,0.82),rgba(8,10,16,0.76))] px-9 py-8 shadow-[0_20px_60px_rgba(0,0,0,0.32)]">
        <header className="flex items-start justify-between gap-6 border-b border-[color:var(--line)]/85 pb-5">
          <div className="max-w-[64%]">
            <p className="ritual-display text-[0.7rem] tracking-[0.34em] text-[color:var(--gold-bright)]/76">
              Cassell Sealed Archive
            </p>
            <p className="mt-2 text-[0.8rem] tracking-[0.14em] text-zinc-400">
              DRTI // Dragon Raja Type Indicator
            </p>
          </div>
          <div className="text-right text-[0.8rem] leading-6 text-zinc-300">
            <p>密档编号 // {result.code}-0724</p>
            <p>访问等级 // 狮心会保密级</p>
          </div>
        </header>

        <div className="mt-8 text-center">
          <p className="text-[0.92rem] tracking-[0.1em] text-zinc-400">你的龙族人格是</p>
          <h2 className={exportMode ? "mt-3 text-[4.25rem] font-semibold leading-[1.02] text-zinc-50" : "mt-5 text-3xl font-semibold leading-[1.08]"}>
            {result.representativeCharacter}
          </h2>
          <p
            className={[
              "ritual-display font-bold text-[color:var(--gold-bright)]",
              exportMode ? "mt-3 text-[1.46rem] tracking-[0.08em]" : "mt-4 text-[1rem] tracking-[0.16em]",
            ].join(" ")}
          >
            {result.code} - {result.name}
          </p>
        </div>
      </section>

      <section className="mt-5 rounded-[1.85rem] border border-[color:var(--line)] bg-[linear-gradient(180deg,rgba(10,12,18,0.76),rgba(8,10,16,0.72))] px-9 py-7 shadow-[0_20px_60px_rgba(0,0,0,0.24)]">
        <div className="border-b border-[color:var(--line)]/85 pb-6 text-center">
          <p className="ritual-display text-[0.7rem] tracking-[0.24em] text-[color:var(--gold-bright)]/62">
            人物印象摘录
          </p>
          <blockquote className={exportMode ? "mx-auto mt-3 max-w-[31rem] text-[1.62rem] font-medium leading-[1.56] text-zinc-50" : "mt-5 text-center text-xl leading-9 text-zinc-50"}>
            “{result.representativeQuote}”
          </blockquote>
        </div>

        <div className="border-b border-[color:var(--line)]/70 py-6">
          <p className={exportMode ? "mx-auto max-w-[34rem] text-center text-[1.1rem] leading-[1.86] text-zinc-100" : "text-base leading-8 text-zinc-200"}>
            {posterCopyByType[result.code]}
          </p>
        </div>

        <div className="pt-6">
          <p className="ritual-display text-[0.7rem] tracking-[0.24em] text-[color:var(--gold-bright)]/76">
            Origin Signature
          </p>
          <div className="mt-4 space-y-3">
            {archiveFields(result).map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[7.8rem_1fr] items-start gap-5 border-b border-[rgba(214,178,118,0.12)] pb-3 last:border-b-0 last:pb-0"
              >
                <p className="pt-0.5 text-[0.82rem] leading-5 tracking-[0.08em] text-zinc-500">
                  {label}
                </p>
                <p className="text-[1.12rem] leading-7 font-medium text-zinc-50">
                  {value}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 ritual-display text-[0.58rem] tracking-[0.24em] text-zinc-500">
            DRTI / Dragon Raja Type Indicator
          </p>
        </div>
      </section>
    </article>
  );
}

export function ArchivePoster({ result }: { result: ResultTypeDefinition }) {
  return (
    <div
      className="pointer-events-none fixed left-[-12000px] top-0 h-[1080px] w-[720px] overflow-hidden"
      aria-hidden="true"
    >
      <PosterBody result={result} exportMode />
    </div>
  );
}
