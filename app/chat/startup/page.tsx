"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";

const quickQuestions = [
  "你后来后悔吗？",
  "创业最大的痛苦是什么？",
  "你为什么还是选了这条路？",
  "我现在最该补什么？",
  "如果重来一次你还会这么选吗？",
  "我最该警惕什么？",
];

type ChatMessage = {
  role: "future" | "user";
  content: string;
};

const initialMessages: ChatMessage[] = [
  {
    role: "future",
    content:
      "我是走上创业试错线 3 年后的你。我没有活成最稳定的版本，但我活成了一个更敢对现实下手的人。",
  },
  {
    role: "future",
    content:
      "你想先问我这条路值不值得，还是问我为什么明知道不稳还要选它？",
  },
];

function getFutureReply(question: string) {
  if (question.includes("后悔")) {
    return "我后悔过很多具体决策，但我很少后悔选了这条路本身。因为它至少让我尽早知道：我到底能不能扛事，能不能面对真实反馈。";
  }

  if (question.includes("痛苦")) {
    return "最大的痛苦不是忙，而是你拼了命做一件事，但市场可能根本不在乎。那种“你很努力，但没人买单”的感觉，非常扎心。";
  }

  if (question.includes("为什么")) {
    return "因为你本来就不是那种只靠想象就能安心的人。你需要真的去做，真的去撞，真的去被现实教育一次，才会甘心。";
  }

  if (question.includes("补什么")) {
    return "你最该补的不是更宏大的梦想，而是更扎实的执行、表达、成交和持续推进能力。想法从来不是最稀缺的，做成才是。";
  }

  if (question.includes("重来")) {
    return "如果重来一次，我未必会用完全一样的方式做，但我大概率还是会选一条更靠近真实试错的路。因为那是你成长最快的时候。";
  }

  if (question.includes("警惕")) {
    return "最该警惕的，是你一激动就开干，但一没有结果就迅速泄气。创业不怕慢，怕的是情绪化推进。";
  }

  return "这条路不保证你赢，但会很快让你看清：你到底只是喜欢想象自己很厉害，还是愿意真正把事情做成。";
}

export default function StartupChatPage() {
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
            3 年后的你 · 创业试错线
          </h1>

          <p className="max-w-3xl text-base leading-7 text-zinc-300 md:text-lg">
            你现在最怕的，可能不是失败，
            而是拼了很久以后，发现这条路根本没人买单。
          </p>
        </div>
      </section>

      <section className="px-6 pb-8">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <h2 className="mb-4 text-xl font-semibold">这个未来版本的你</h2>

            <div className="space-y-3 text-sm leading-6 text-zinc-400">
              <p>• 更敢试错</p>
              <p>• 更懂现实反馈</p>
              <p>• 更会扛压力</p>
              <p>• 讨厌空想，偏爱动手</p>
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
              <p className="mb-3 text-sm font-medium text-zinc-300">快捷提问</p>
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
                href="/route/startup"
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