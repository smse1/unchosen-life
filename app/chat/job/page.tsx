"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";

const quickQuestions = [
  "你后来后悔吗？",
  "工作后的生活真的更稳吗？",
  "你为什么选了这条路？",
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
      "我是走上稳定就业线 3 年后的你。我没有活成最锋利的版本，但我活成了一个更能对自己生活负责的人。",
  },
  {
    role: "future",
    content:
      "你想先问我，稳定到底是不是一种妥协，还是问我这几年值不值得？",
  },
];

function getFutureReply(question: string) {
  if (question.includes("后悔")) {
    return "我后悔过一些瞬间，尤其是看到别人还在快速成长的时候。但如果你问我这条路是不是错的，我不会这么说。它至少让我先站稳了，而不是一直漂着。";
  }

  if (question.includes("稳")) {
    return "更稳是真的。收入、作息、生活秩序，都会比以前更可控。但稳的代价也是真的——你会更容易习惯已有节奏，也更容易失去重新跃迁的勇气。";
  }

  if (question.includes("为什么")) {
    return "因为当时的你其实最需要的，不是再赌一次，而是先让自己从长期不确定里落地。你当时真正缺的不是梦想，而是生活的抓手。";
  }

  if (question.includes("补什么")) {
    return "你最该补的，是把工作经验沉淀成自己的能力资产，而不是只完成任务。别只做一个被安排的人，要慢慢变成能判断、能负责的人。";
  }

  if (question.includes("重来")) {
    return "如果重来一次，我大概率还是会先选这条路。但我会提醒你，别把“先稳定一下”拖成“以后再说”。稳定应该是跳板，不是终点。";
  }

  if (question.includes("警惕")) {
    return "最该警惕的，是你慢慢适应了安全感，却不再推动自己成长。生活一旦变顺，很容易把野心磨钝。";
  }

  return "这条路不会让你立刻变成最耀眼的人，但它会让你先拥有一个可持续的自己。前提是，你别在稳定里把自己过得越来越保守。";
}

export default function JobChatPage() {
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
            3 年后的你 · 稳定就业线
          </h1>

          <p className="max-w-3xl text-base leading-7 text-zinc-300 md:text-lg">
            你现在最怕的，可能不是辛苦，
            而是以后回头看，会不会觉得自己太早妥协了。
          </p>
        </div>
      </section>

      <section className="px-6 pb-8">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <h2 className="mb-4 text-xl font-semibold">这个未来版本的你</h2>

            <div className="space-y-3 text-sm leading-6 text-zinc-400">
              <p>• 更稳定</p>
              <p>• 更现实</p>
              <p>• 更在意生活秩序</p>
              <p>• 偶尔会反问自己是不是太早求稳</p>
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
                href="/route/job"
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