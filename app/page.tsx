import Link from "next/link";
import Navbar from "@/components/Navbar";

const branches = [
  {
    title: "深造科研线",
    description: "你没有走得更快，但你走得更深。",
  },
  {
    title: "稳定就业线",
    description: "你先解决现实，再慢慢争取理想。",
  },
  {
    title: "AI 转型线",
    description: "你在最焦虑的时候，逼自己完成了跃迁。",
  },
  {
    title: "创业试错线",
    description: "你没等准备好才出发，所以你先摔，也先长大。",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="flex min-h-screen items-center px-6 pt-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-400">
              未选择的人生
            </p>

            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
              如果你现在换一个选择，
              <br />
              3 年后的你会变成谁？
            </h1>

            <p className="mb-8 max-w-2xl text-base leading-7 text-zinc-300 md:text-lg">
              输入你的现状，系统会基于你的目标、压力、偏好与现实约束，
              生成 4 条未来分支，并让你和不同版本的未来自己对话。
            </p>

            <div className="mb-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/setup"
                className="rounded-2xl bg-white px-6 py-3 text-center text-sm font-semibold text-black transition hover:scale-105"
              >
                开始生成我的平行人生
              </Link>

              <Link
                href="/example"
                className="rounded-2xl border border-zinc-700 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-zinc-900"
              >
                先看一个示例结果
              </Link>
            </div>

            <div className="grid gap-3 text-sm text-zinc-400 sm:grid-cols-3">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
                3 分钟完成基础设定
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
                生成 4 条未来路线
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
                和未来的自己对话
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            {branches.map((branch) => (
              <div
                key={branch.title}
                className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h2 className="text-xl font-semibold">{branch.title}</h2>
                </div>
                <p className="text-sm leading-6 text-zinc-400">
                  {branch.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-900 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              这不是性格测试，也不是算命。
            </h2>
            <p className="mx-auto max-w-3xl text-sm leading-7 text-zinc-400 md:text-base">
              它更像一个人生决策沙盘：把不同选择可能通向的未来摆在你面前，
              让你看到代价、风险、后悔值，以及不同未来版本的你会怎么评价现在。
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 text-left">
              <h3 className="mb-3 text-lg font-semibold">不是给你唯一答案</h3>
              <p className="text-sm leading-6 text-zinc-400">
                我们不会告诉你“正确人生”是什么，只会把不同选择的代价和可能性摆出来。
              </p>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 text-left">
              <h3 className="mb-3 text-lg font-semibold">不是只讲结果</h3>
              <p className="text-sm leading-6 text-zinc-400">
                你会看到每条路线的风险、压力、后悔值，以及最容易卡住的关键节点。
              </p>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 text-left">
              <h3 className="mb-3 text-lg font-semibold">不是只给一份报告</h3>
              <p className="text-sm leading-6 text-zinc-400">
                你还可以进入不同路线，直接和 3 年后的自己聊天，听他怎么评价今天的决定。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-900 px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-500">
            开始之前
          </p>
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            你真正想知道的，可能不是哪条路最好。
          </h2>
          <p className="mx-auto mb-8 max-w-3xl text-base leading-8 text-zinc-400">
            而是以后某一天回头看，
            你会不会觉得自己当初太早放弃、太晚开始，或者在犹豫里错过了真正的积累期。
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/setup"
              className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-black transition hover:scale-105"
            >
              现在开始生成
            </Link>

            <Link
              href="/example"
              className="rounded-2xl border border-zinc-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-900"
            >
              先看看别人会得到什么
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-900 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
          <p>未选择的人生 · 一个帮助你比较不同人生路线代价与可能性的未来分支模拟器</p>
          <div className="flex gap-4">
            <Link href="/setup" className="hover:text-zinc-300">
              开始生成
            </Link>
            <Link href="/example" className="hover:text-zinc-300">
              示例结果
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}