import { posterCopyByType } from "@/data/drti";
import { DRTI_EXPORT_POSTER_ID } from "@/lib/drti/poster";
import type { ResultTypeDefinition } from "@/types/drti";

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
          ? "w-[1080px] min-h-[1920px] border-[color:var(--gold)]/35 bg-[color:var(--obsidian)] px-16 py-18"
          : "ritual-panel panel-tree mx-auto aspect-[9/16] w-full max-w-[320px] rounded-[2rem] px-6 py-7",
      ].join(" ")}
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(9,11,16,0.96) 0%, rgba(10,10,16,0.92) 100%), url('/textures/world-tree-lineart.png'), url('/textures/gold-crack.svg')",
        backgroundSize: "cover, cover, cover",
        backgroundPosition: "center, center, center",
      }}
    >
      <div className="flex items-start justify-between gap-6 border-b border-[color:var(--line)] pb-6">
        <div className="max-w-[60%]">
          <p className="ritual-display text-xs tracking-[0.45em] text-[color:var(--gold-bright)]/78">
            Cassell Sealed Archive
          </p>
          <p className="mt-2 text-sm tracking-[0.28em] text-zinc-400">
            DRTI // Dragon Raja Type Indicator
          </p>
        </div>
        <div className="text-right text-sm leading-6 text-zinc-400">
          <p>密档编号 // {result.code}-0724</p>
          <p>访问等级 // 狮心会保密级</p>
        </div>
      </div>

      <div className={exportMode ? "flex min-h-[calc(1920px-180px)] flex-col py-14" : "flex h-full flex-col py-8"}>
        <div className="text-center">
          <p className="text-sm tracking-[0.24em] text-zinc-400">你的龙族人格是</p>
          <h2 className={exportMode ? "mt-6 text-6xl font-semibold leading-[1.02]" : "mt-5 text-3xl font-semibold leading-[1.08]"}>
            {result.representativeCharacter}
          </h2>
          <p
            className={[
              "ritual-display font-bold text-[color:var(--gold-bright)]",
              exportMode ? "mt-6 text-[2rem] tracking-[0.18em]" : "mt-4 text-[1rem] tracking-[0.16em]",
            ].join(" ")}
          >
            {result.code} - {result.name}
          </p>
        </div>

        <div className="mt-8 flex items-center gap-4 text-[color:var(--gold-bright)]/66">
          <span className="h-px flex-1 bg-[color:var(--line)]" />
          <span className="ritual-display text-xs tracking-[0.38em]">代表性台词</span>
          <span className="h-px flex-1 bg-[color:var(--line)]" />
        </div>

        <blockquote className={exportMode ? "mt-6 text-center text-[2rem] leading-[1.5] text-zinc-50" : "mt-5 text-center text-xl leading-9 text-zinc-50"}>
          “{result.representativeQuote}”
        </blockquote>

        <p className={exportMode ? "mt-10 text-xl leading-10 text-zinc-200" : "mt-7 text-base leading-8 text-zinc-200"}>
          {posterCopyByType[result.code]}
        </p>

        <div className="mt-auto grid gap-4 border-t border-[color:var(--line)] pt-6">
          <div className={exportMode ? "text-lg leading-8 text-zinc-300" : "text-sm leading-7 text-zinc-300"}>
            <p>学院判定：{result.academyTendency}</p>
            <p>社交风格：{result.socialStyle}</p>
            <p>情感模式：{result.romanceStyle}</p>
          </div>
          <div className="border border-[color:var(--line)] bg-[rgba(18,14,21,0.78)] px-4 py-4">
            <p className="ritual-display text-xs tracking-[0.38em] text-[color:var(--gold-bright)]/78">
              DRTI Signature
            </p>
            <p className={exportMode ? "mt-4 text-lg leading-8 text-zinc-200" : "mt-3 text-sm leading-7 text-zinc-200"}>
              代表言灵：{result.kotodama}
            </p>
            <p className={exportMode ? "mt-2 text-lg leading-8 text-zinc-200" : "mt-2 text-sm leading-7 text-zinc-200"}>
              锚定角色：{result.representativeCharacter}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ArchivePoster({ result }: { result: ResultTypeDefinition }) {
  return (
    <>
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-zinc-50">学院秘档预览</h2>
          <p className="text-sm text-zinc-400">一键生成 9:16 竖版分享图</p>
        </div>
        <PosterBody result={result} exportMode={false} />
      </section>

      <div className="pointer-events-none fixed left-[-200vw] top-0 opacity-100" aria-hidden="true">
        <PosterBody result={result} exportMode />
      </div>
    </>
  );
}
