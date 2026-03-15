import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function JobRoutePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="px-6 pb-12 pt-32">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-400">
            分支详情
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
            稳定就业线
            <br />
            更早进入现实反馈回路的一条路
          </h1>

          <p className="max-w-3xl text-base leading-7 text-zinc-300 md:text-lg">
            这条路更强调现实稳定、收入秩序和生活可控性，适合希望先把基本盘打稳的人。
          </p>
        </div>
      </section>

      <section className="px-6 pb-10">
        <div className="mx-auto max-w-5xl rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
          <h2 className="mb-4 text-2xl font-semibold">路线简介</h2>
          <div className="space-y-4 text-sm leading-7 text-zinc-400 md:text-base">
            <p>
              你会更早进入工作的节奏，开始面对真实项目、团队协作和收入回报。
              这条路会让你更快知道“社会到底如何评价你的能力”。
            </p>
            <p>
              但它的难点在于，你可能会逐渐适应稳定，也更难腾出整块时间做高强度跃迁。
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-10">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <h3 className="mb-3 text-xl font-semibold">3 个月后</h3>
            <p className="text-sm leading-6 text-zinc-400">
              你会开始感受到现实世界的节奏，收入和日常秩序会让你安心不少。
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <h3 className="mb-3 text-xl font-semibold">1 年后</h3>
            <p className="text-sm leading-6 text-zinc-400">
              你会建立更稳定的生活模式，但也会开始思考：我是不是只是变得更熟练，而不是更强。
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <h3 className="mb-3 text-xl font-semibold">3 年后</h3>
            <p className="text-sm leading-6 text-zinc-400">
              你会拥有更强的现实支撑，但也可能会面对“安全感提升了，野心却变钝了”的问题。
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl rounded-3xl border border-zinc-800 bg-zinc-950 p-8 text-center">
          <h2 className="mx-auto mb-8 max-w-3xl text-2xl font-bold leading-relaxed md:text-4xl">
            有时候先站稳，不是妥协，是在为以后留余地。
          </h2>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/chat/job"
              className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-black transition hover:scale-105"
            >
              和 3 年后的我聊聊
            </Link>

            <Link
              href="/result"
              className="rounded-2xl border border-zinc-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-900"
            >
              返回结果总览
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}