import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function StartupRoutePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="px-6 pb-12 pt-32">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-400">
            分支详情
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
            创业试错线
            <br />
            风险最大，但成长速度也最快的一条路
          </h1>

          <p className="max-w-3xl text-base leading-7 text-zinc-300 md:text-lg">
            这条路不稳定，也不温和。它会快速放大你的执行力、判断力、抗压能力和短板。
          </p>
        </div>
      </section>

      <section className="px-6 pb-10">
        <div className="mx-auto max-w-5xl rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
          <h2 className="mb-4 text-2xl font-semibold">路线简介</h2>
          <div className="space-y-4 text-sm leading-7 text-zinc-400 md:text-base">
            <p>
              你会比别人更早面对“做东西到底有没有人要”这个问题。你会频繁试错、频繁调整，
              也会更早感受到现实的冷水和真实反馈。
            </p>
            <p>
              这条路的回报不是线性的，最难的是在一段时间没有结果时，依然能继续往前推。
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-10">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <h3 className="mb-3 text-xl font-semibold">3 个月后</h3>
            <p className="text-sm leading-6 text-zinc-400">
              你会很兴奋，也会很焦虑。因为事情很多，但真正有结果的还很少。
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <h3 className="mb-3 text-xl font-semibold">1 年后</h3>
            <p className="text-sm leading-6 text-zinc-400">
              你会比以前更清楚市场、用户和自己到底差在哪，也会被迫成长得很快。
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <h3 className="mb-3 text-xl font-semibold">3 年后</h3>
            <p className="text-sm leading-6 text-zinc-400">
              不论项目成没成，你都会变成一个更懂现实、更敢动手、也更知道自己极限在哪的人。
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl rounded-3xl border border-zinc-800 bg-zinc-950 p-8 text-center">
          <h2 className="mx-auto mb-8 max-w-3xl text-2xl font-bold leading-relaxed md:text-4xl">
            这条路不保证成功，但会逼你快速长成另外一种人。
          </h2>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/chat/startup"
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