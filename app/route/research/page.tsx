import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function ResearchRoutePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="px-6 pb-12 pt-32">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-400">
            分支详情
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
            深造科研线
            <br />
            走得不快，但会走得更深的一条路
          </h1>

          <p className="max-w-3xl text-base leading-7 text-zinc-300 md:text-lg">
            这条路适合愿意接受慢反馈、长期积累、并且希望在一个方向上不断向下挖深的人。
          </p>
        </div>
      </section>

      <section className="px-6 pb-10">
        <div className="mx-auto max-w-5xl rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
          <h2 className="mb-4 text-2xl font-semibold">路线简介</h2>
          <div className="space-y-4 text-sm leading-7 text-zinc-400 md:text-base">
            <p>
              你会把更多时间花在基础能力、研究深度和长期输出上。短期内你不会立刻看到很强的现实反馈，
              但你会慢慢形成自己的判断力、研究习惯和问题意识。
            </p>
            <p>
              这条路真正难的，不是辛苦，而是你要接受“进步很慢、但依然值得继续”的状态。
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-10">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <h3 className="mb-3 text-xl font-semibold">3 个月后</h3>
            <p className="text-sm leading-6 text-zinc-400">
              你开始更系统地看论文、整理问题，生活节奏可能更单调，但思考深度会提升。
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <h3 className="mb-3 text-xl font-semibold">1 年后</h3>
            <p className="text-sm leading-6 text-zinc-400">
              你会形成自己的研究方向感，开始积累论文、项目或更扎实的方法论能力。
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <h3 className="mb-3 text-xl font-semibold">3 年后</h3>
            <p className="text-sm leading-6 text-zinc-400">
              你会拥有更深的专业壁垒，但也可能会反复问自己：这条慢路值不值得。
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl rounded-3xl border border-zinc-800 bg-zinc-950 p-8 text-center">
          <h2 className="mx-auto mb-8 max-w-3xl text-2xl font-bold leading-relaxed md:text-4xl">
            慢一点，不代表你没有前进。
          </h2>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/chat/research"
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