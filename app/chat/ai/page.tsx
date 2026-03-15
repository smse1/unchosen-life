import Link from "next/link";
import Navbar from "@/components/Navbar";

const quickQuestions = [
  "你后来后悔吗？",
  "你最难熬的阶段是什么？",
  "现在的我最该补什么？",
  "你为什么没走稳定路线？",
  "如果重来一次你还会这么选吗？",
  "我现在最该停止什么？",
];

const chatMessages = [
  {
    role: "future",
    content:
      "我是走上 AI 转型线 3 年后的你。我没有活成最轻松的版本，但我很清楚，你现在最该跨过去的坎是什么。",
  },
  {
    role: "future",
    content:
      "你想先问我后不后悔，还是问我怎么熬过最难的时候？",
  },
  {
    role: "user",
    content: "你后来后悔吗？",
  },
  {
    role: "future",
    content:
      "我后悔过，尤其是刚开始那半年。那时候你会觉得自己什么都晚了，别人已经在跑，你还在补基础。",
  },
  {
    role: "future",
    content:
      "但如果你问我重来一次会不会换，我大概率不会。因为那段难熬的时间，是我第一次真正靠自己把人生拧了一次方向。",
  },
];

export default function AIChatPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="px-6 pb-10 pt-32">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-400">
            未来对话
          </p>

          <h1 className="mb-4 text-4xl font-bold leading-tight md:text-5xl">
            3 年后的你 · AI 转型线
          </h1>

          <p className="max-w-3xl text-base leading-7 text-zinc-300 md:text-lg">
            我知道你现在最纠结的，不是选哪条路，
            而是怕选了以后撑不住。
          </p>
        </div>
      </section>

      <section className="px-6 pb-8">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <h2 className="mb-4 text-xl font-semibold">这个未来版本的你</h2>

            <div className="space-y-3 text-sm leading-6 text-zinc-400">
              <p>• 比现在更果断</p>
              <p>• 见过几次失败</p>
              <p>• 不再把准备当行动</p>
              <p>• 对你有一点恨铁不成钢</p>
            </div>

            <div className="mt-6 rounded-2xl border border-zinc-800 bg-black p-4">
              <p className="text-sm leading-6 text-zinc-400">
                他知道你现在最容易卡住的地方，
                也知道你真正怕的不是失败，而是白白消耗几年。
              </p>
            </div>
          </aside>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <div className="mb-6 space-y-4">
              {chatMessages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-7 ${
                      message.role === "user"
                        ? "bg-white text-black"
                        : "bg-black text-zinc-200 border border-zinc-800"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-6">
              <p className="mb-3 text-sm font-medium text-zinc-300">
                快捷提问
              </p>

              <div className="flex flex-wrap gap-3">
                {quickQuestions.map((question) => (
                  <button
                    key={question}
                    className="rounded-2xl border border-zinc-800 bg-black px-4 py-2 text-sm text-zinc-300 transition hover:bg-zinc-900 hover:text-white"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-black p-4">
              <div className="flex flex-col gap-4 sm:flex-row">
                <input
                  type="text"
                  placeholder="输入你想问未来自己的问题……"
                  className="flex-1 rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white outline-none transition focus:border-zinc-600"
                />
                <button className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-black transition hover:scale-105">
                  发送
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/share"
                className="rounded-2xl bg-white px-6 py-3 text-center text-sm font-semibold text-black transition hover:scale-105"
              >
                生成我的结果卡片
              </Link>

              <Link
                href="/route/ai"
                className="rounded-2xl border border-zinc-700 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-zinc-900"
              >
                返回这条人生
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}