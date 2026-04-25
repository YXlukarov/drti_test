import Link from "next/link";

export function HomeHero() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-zinc-100">
      <section className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-md flex-col justify-center">
        <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">
          DRTI // Dragon Raja Type Indicator
        </p>
        <h1 className="mt-6 text-4xl font-semibold leading-tight">
          卡塞尔学院人格档案测试
        </h1>
        <p className="mt-4 text-sm leading-7 text-zinc-300">
          你的火焰、潮汐、王冠与面纱，将汇成哪一个命运编号。
        </p>
        <Link
          href="/test"
          className="mt-10 inline-flex h-14 items-center justify-center border border-amber-500 bg-amber-500/10 text-base font-medium text-amber-100"
        >
          开始测试
        </Link>
        <div className="mt-6 flex gap-2 text-xs text-zinc-400">
          <span className="border border-zinc-800 px-3 py-1">24题</span>
          <span className="border border-zinc-800 px-3 py-1">约3-5分钟</span>
          <span className="border border-zinc-800 px-3 py-1">
            生成专属档案海报
          </span>
        </div>
      </section>
    </main>
  );
}
