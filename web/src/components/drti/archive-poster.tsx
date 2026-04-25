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
          ? "w-[1080px] border-[color:var(--gold)]/35 bg-[color:var(--obsidian)] px-16 py-18"
          : "ritual-panel mx-auto w-full max-w-[420px] px-6 py-7",
      ].join(" ")}
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(9,11,16,0.96) 0%, rgba(10,10,16,0.92) 100%), url('/textures/obsidian-scale.svg'), url('/textures/gold-crack.svg')",
        backgroundSize: "cover, cover, cover",
        backgroundPosition: "center, center, center",
      }}
    >
      <div className="flex items-center justify-between gap-6 border-b border-[color:var(--line)] pb-6">
        <div>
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

      <div className={exportMode ? "py-14" : "py-10"}>
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              className={[
                "ritual-display font-bold leading-none text-[color:var(--gold-bright)]",
                exportMode ? "text-[6rem]" : "text-[3.2rem]",
              ].join(" ")}
            >
              {result.code}
            </p>
            <p className="mt-3 text-sm tracking-[0.3em] text-zinc-400">
              PERSONA DESIGNATION
            </p>
          </div>
          <div className="max-w-[34rem]">
            <h2 className={exportMode ? "text-5xl font-semibold leading-tight" : "text-3xl font-semibold leading-tight"}>
              {result.name}
            </h2>
            <p className={exportMode ? "mt-4 text-2xl leading-10 text-zinc-200" : "mt-4 text-lg leading-8 text-zinc-200"}>
              {result.tagline}
            </p>
          </div>
        </div>

        <p className={exportMode ? "mt-10 text-xl leading-10 text-zinc-200" : "mt-8 text-base leading-8 text-zinc-200"}>
          {posterCopyByType[result.code]}
        </p>
      </div>

      <div className="grid gap-4 border-t border-[color:var(--line)] pt-6 md:grid-cols-[1.4fr_1fr]">
        <div className={exportMode ? "text-lg leading-8 text-zinc-300" : "text-sm leading-7 text-zinc-300"}>
          <p>学院判定：{result.academyTendency}</p>
          <p>社交风格：{result.socialStyle}</p>
          <p>情感模式：{result.romanceStyle}</p>
        </div>
        <div className="border border-[color:var(--line)] bg-[rgba(18,14,21,0.78)] px-4 py-4">
          <p className="ritual-display text-xs tracking-[0.38em] text-[color:var(--gold-bright)]/78">
            SIGNATURE
          </p>
          <p className={exportMode ? "mt-4 text-lg leading-8 text-zinc-200" : "mt-3 text-sm leading-7 text-zinc-200"}>
            代表言灵：{result.kotodama}
          </p>
          <p className={exportMode ? "mt-2 text-lg leading-8 text-zinc-200" : "mt-2 text-sm leading-7 text-zinc-200"}>
            锚定角色：{result.representativeCharacter}
          </p>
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
          <p className="text-sm text-zinc-400">一键生成完整竖版长图</p>
        </div>
        <PosterBody result={result} exportMode={false} />
      </section>

      <div className="pointer-events-none fixed left-[-200vw] top-0 opacity-100" aria-hidden="true">
        <PosterBody result={result} exportMode />
      </div>
    </>
  );
}
