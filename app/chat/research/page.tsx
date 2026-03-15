"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";

const quickQuestions = [
  "你后来后悔吗？",
  "走这条路最大的代价是什么？",
  "你是怎么熬过慢反馈的？",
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
      "我是走上深造科研线 3 年后的你。我没有活成最快的版本，但我活成了一个更能沉下去的人。",
  },
  {
    role: "future",
    content:
      "你想先问我这条慢路值不值得，还是问我怎么扛住那种长期没有明显反馈的日子？",
  },
];

function getFutureReply(question: string) {
  if (question.includes("后悔")) {
    return "我后悔过一些低谷时刻，尤其是看着别人已经开始拿到现实回报的时候。但我也清楚，这条路给了我一种别的路很难给的东西——真正扎实的积累。";
  }

  if (question.includes("代价")) {
    return "最大的代价不是辛苦，而是慢。你会长期处在一种“我明明很努力，但为什么还没有明显结果”的状态里。这很磨人。";
  }

  if (question.includes("慢反馈") || question.includes("熬")) {
    return "靠的不是热血，是习惯。你不能天天靠意义感活着，你得靠固定的节奏、固定的输出和一点点自己给自己的秩序感撑过去。";
  }

  if (question.includes("补什么")) {
    return "你最该补的不是再多看一点，而是把你学到的东西组织成自己的表达和判断。科研不是囤知识，是慢慢形成自己的问题意识。";
  }

  if (question.includes("重来")) {
    return "如果重来一次，我大概率还是会选。但我会少一点急于求成，多一点接受这条路本来就不是快路。";
  }

  if (question.includes("警惕")) {
    return "最该警惕的，是在还没真正走到收获期之前，就因为焦虑而不断怀疑这条路的价值。";
  }

  return "这条路不会让你很快赢，但它会让你慢慢变得更深。问题从来不是它有没有价值，而是你能不能熬到价值显现。";
}

export default function ResearchChatPage() {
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
            3 年后的你 · 深造科研线
          </h1>

          <p className="max-w-3xl text-base leading-7 text-zinc-300 md:text-lg">
            你现在最怕的，可能不是难，
            而是走了很久以后，别人都变了，你却还在慢慢积累。
          </p>
        </div>
      </section>

      <section className="px-6 pb-8">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <h2 className="mb-4 text-xl font-semibold">这个未来版本的你</h2>

            <div className="space-y-3 text-sm leading-6 text-zinc-400">
              <p>• 更沉稳</p>
              <p>• 更能忍受慢反馈</p>
              <p>• 更有研究深度</p>
              <p>• 偶尔会怀疑这条慢路是否值得</p>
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
                href="/route/research"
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