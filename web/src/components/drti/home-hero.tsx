import Link from "next/link";

export function HomeHero() {
  return (
    <main className="page-reveal min-h-screen px-6 py-10 text-zinc-100 sm:px-8">
      <section className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-lg flex-col justify-center">
        <div className="ritual-panel overflow-hidden px-6 py-8 sm:px-8 sm:py-10">
          <p className="ritual-display text-xs tracking-[0.42em] text-[color:var(--gold-bright)]/85">
            DRTI // Dragon Raja Type Indicator
          </p>
          <p className="mt-3 text-sm text-[color:var(--muted)]">
            卡塞尔学院密档室正在调取你的精神谱系与命运坐标。
          </p>

          <div className="mt-10 hero-reveal">
            <h1 className="ritual-heading text-[color:var(--foreground)]">
              卡塞尔学院人格档案测试
            </h1>
            <p className="mt-5 text-base leading-8 text-zinc-200 sm:text-lg">
              在龙血、命运与选择交错的回廊里，找到最像你的那一份学院秘档。
            </p>
          </div>

          <Link
            href="/test"
            className="mt-10 inline-flex h-15 w-full items-center justify-center border border-[color:var(--gold)] bg-[color:var(--blood-soft)] px-5 text-base font-semibold text-[color:var(--gold-bright)] shadow-[0_0_36px_rgba(124,22,39,0.18)] sm:w-auto sm:min-w-[220px]"
          >
            开始测试
          </Link>

          <div className="mt-7 grid grid-cols-1 gap-2 text-sm text-[color:var(--muted)] sm:grid-cols-3">
            <span className="ritual-chip px-3 py-2">24 题单题推进</span>
            <span className="ritual-chip px-3 py-2">约 4-5 分钟</span>
            <span className="ritual-chip px-3 py-2">生成学院秘档长图</span>
          </div>
        </div>
      </section>
    </main>
  );
}
