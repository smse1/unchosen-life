"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";

const quickQuestions = [
  "你后来后悔吗？",
  "你最难熬的阶段是什么？",
  "现在的我最该补什么？",
  "你为什么没走稳定路线？",
  "如果重来一次你还会这么选吗？",
  "我现在最该停止什么？",
];

type ChatMessage = {
  role: "future" | "user";
  content: string;
};

const initialMessages: ChatMessage[] = [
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
];

function getFutureReply(question: string) {
  if (question.includes("后悔")) {
    return "我后悔过，尤其是刚开始那半年。那时候你会觉得自己什么都晚了，别人已经在跑，你还在补基础。但如果重来一次，我大概率还是会选这条路，因为那是我第一次真正把人生拧向自己想去的方向。";
  }

  if (question.includes("最难熬") || question.includes("难")) {
    return "最难熬的不是忙，而是努力了很久却看不到结果。你会一度怀疑自己是不是选错了方向。真正撑过去的方法，不是等信心来了再做，而是先靠纪律把自己拖过去。";
  }

  if (question.includes("补什么")) {
    return "你最该补的不是某一个具体技术，而是把输入变成输出的能力。别再只是学，要开始做作品、做项目、写总结，让能力留下痕迹。";
  }

  if (question.includes("稳定")) {
    return "我不是没想过稳定路线。我只是很清楚，如果我当时为了安全感放弃跃迁，几年后我大概率会更遗憾。对你来说，最难受的从来不是累，而是明明不甘心却假装自己满足。";
  }

  if (question.includes("重来")) {
    return "如果重来一次，我还是会选，但我会更早开始，也会少一点空想，多一点实际输出。你现在最大的损耗，不是能力不够，而是迟迟不肯进入真正的行动状态。";
  }

  if (question.includes("停止")) {
    return "你现在最该停止的，是一边焦虑，一边继续囤信息。你不缺道理，也不缺方向感，你缺的是把一条路真的走出痕迹。";
  }

  return "我知道你现在最怕的，不是辛苦，而是走了一段之后发现不值得。但很多路的价值，不是在起点看出来的，而是在你真正走进去之后才慢慢显现。你现在最需要的，是少想一点结果，多推进一步。";
}

export default function AIChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");

  const handleSend = (text: string) => {
    const content = text.trim();
    if (!content) return;

    const userMessage: ChatMessage = {
      role: "user",
      content,
    };

    const futureReply: ChatMessage = {
      role: "future",
      content: getFutureReply(content),
    };

    setMessages((prev) => [...prev, userMessage, futureReply]);
    setInput("");
  };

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
              {messages.map((message, index) => (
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
                        : "border border-zinc-800 bg-black text-zinc-200"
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
                    onClick={() => handleSend(question)}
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
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSend(input);
                    }
                  }}
                  placeholder="输入你想问未来自己的问题……"
                  className="flex-1 rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white outline-none transition focus:border-zinc-600"
                />
                <button
                  onClick={() => handleSend(input)}
                  className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-black transition hover:scale-105"
                >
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