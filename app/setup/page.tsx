"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

type UserProfile = {
  age: string;
  stage: string;
  major: string;
  city: string;
  question: string;
  stability: string;
  priority: string;
  feedback: string;
  decisionStyle: string;
  workStyle: string;
};

export default function SetupPage() {
  const router = useRouter();

  const [step, setStep] = useState(1);

  const [age, setAge] = useState("");
  const [stage, setStage] = useState("本科生");
  const [major, setMajor] = useState("");
  const [city, setCity] = useState("");
  const [question, setQuestion] = useState("");

  const [stability, setStability] = useState("偏稳定");
  const [priority, setPriority] = useState("更看重成长");
  const [feedback, setFeedback] = useState("可以接受延迟回报");
  const [decisionStyle, setDecisionStyle] = useState("偏理性");
  const [workStyle, setWorkStyle] = useState("更擅长独立推进");

  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    if (!savedProfile) return;

    try {
      const profile: UserProfile = JSON.parse(savedProfile);

      setAge(profile.age || "");
      setStage(profile.stage || "本科生");
      setMajor(profile.major || "");
      setCity(profile.city || "");
      setQuestion(profile.question || "");

      setStability(profile.stability || "偏稳定");
      setPriority(profile.priority || "更看重成长");
      setFeedback(profile.feedback || "可以接受延迟回报");
      setDecisionStyle(profile.decisionStyle || "偏理性");
      setWorkStyle(profile.workStyle || "更擅长独立推进");
    } catch (error) {
      console.error("读取本地用户资料失败：", error);
    }
  }, []);

  const handleSubmit = () => {
    const userProfile: UserProfile = {
      age,
      stage,
      major,
      city,
      question,
      stability,
      priority,
      feedback,
      decisionStyle,
      workStyle,
    };

    localStorage.setItem("userProfile", JSON.stringify(userProfile));
    router.push("/result");
  };

  const handleReset = () => {
    localStorage.removeItem("userProfile");

    setAge("");
    setStage("本科生");
    setMajor("");
    setCity("");
    setQuestion("");

    setStability("偏稳定");
    setPriority("更看重成长");
    setFeedback("可以接受延迟回报");
    setDecisionStyle("偏理性");
    setWorkStyle("更擅长独立推进");

    setStep(1);
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="px-6 pb-16 pt-32">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-400">
            人生设定
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
            先告诉我，
            <br />
            现在的你站在哪里。
          </h1>

          <p className="max-w-2xl text-base leading-7 text-zinc-300 md:text-lg">
            我们会根据你的当前阶段、性格偏好和现实约束，
            生成属于你的平行人生分支。
          </p>

          <div className="mt-6 flex items-center gap-3 text-sm">
            <div
              className={`rounded-full px-4 py-2 ${
                step === 1 ? "bg-white text-black" : "bg-zinc-900 text-zinc-400"
              }`}
            >
              1. 当前身份
            </div>
            <div
              className={`rounded-full px-4 py-2 ${
                step === 2 ? "bg-white text-black" : "bg-zinc-900 text-zinc-400"
              }`}
            >
              2. 你的倾向
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-4xl rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              {step === 1 ? (
                <>
                  <h2 className="mb-2 text-2xl font-semibold">第一步：你的当前身份</h2>
                  <p className="text-sm leading-6 text-zinc-400">
                    先从最基础的信息开始，后面我们再补充你的性格倾向。
                  </p>
                </>
              ) : (
                <>
                  <h2 className="mb-2 text-2xl font-semibold">第二步：你的倾向</h2>
                  <p className="text-sm leading-6 text-zinc-400">
                    这些选项没有标准答案，我们只是想更接近真实的你。
                  </p>
                </>
              )}
            </div>

            <button
              onClick={handleReset}
              className="rounded-2xl border border-zinc-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-900"
            >
              清空并重新填写
            </button>
          </div>

          {step === 1 && (
            <>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    年龄
                  </label>
                  <input
                    type="text"
                    placeholder="例如：22"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full rounded-2xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-zinc-600"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    当前阶段
                  </label>
                  <select
                    value={stage}
                    onChange={(e) => setStage(e.target.value)}
                    className="w-full rounded-2xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-zinc-600"
                  >
                    <option>本科生</option>
                    <option>研究生</option>
                    <option>刚工作</option>
                    <option>准备转型</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    专业 / 方向
                  </label>
                  <input
                    type="text"
                    placeholder="例如：通信工程"
                    value={major}
                    onChange={(e) => setMajor(e.target.value)}
                    className="w-full rounded-2xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-zinc-600"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    所在城市
                  </label>
                  <input
                    type="text"
                    placeholder="例如：上海"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-2xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-zinc-600"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  你当前最重要的问题
                </label>
                <textarea
                  rows={5}
                  placeholder="例如：我现在在纠结继续科研、转 AI、直接就业还是尝试做自己的项目。"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="w-full rounded-2xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-zinc-600"
                />
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <button
                  onClick={() => setStep(2)}
                  className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-black transition hover:scale-105"
                >
                  下一步：你的倾向
                </button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    你更偏向稳定还是冒险
                  </label>
                  <select
                    value={stability}
                    onChange={(e) => setStability(e.target.value)}
                    className="w-full rounded-2xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-zinc-600"
                  >
                    <option>偏稳定</option>
                    <option>稍微偏稳定</option>
                    <option>比较平衡</option>
                    <option>稍微偏冒险</option>
                    <option>偏冒险</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    你更看重什么
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full rounded-2xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-zinc-600"
                  >
                    <option>更看重收入</option>
                    <option>更看重成长</option>
                    <option>更看重自由</option>
                    <option>更看重成就感</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    你对反馈节奏的偏好
                  </label>
                  <select
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    className="w-full rounded-2xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-zinc-600"
                  >
                    <option>希望尽快看到反馈</option>
                    <option>可以接受延迟回报</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    你做决定更偏向
                  </label>
                  <select
                    value={decisionStyle}
                    onChange={(e) => setDecisionStyle(e.target.value)}
                    className="w-full rounded-2xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-zinc-600"
                  >
                    <option>偏理性</option>
                    <option>比较平衡</option>
                    <option>偏感性</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    你的推进方式更像哪一种
                  </label>
                  <select
                    value={workStyle}
                    onChange={(e) => setWorkStyle(e.target.value)}
                    className="w-full rounded-2xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-zinc-600"
                  >
                    <option>更擅长独立推进</option>
                    <option>比较平衡</option>
                    <option>更依赖外部节奏</option>
                  </select>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <button
                  onClick={() => setStep(1)}
                  className="rounded-2xl border border-zinc-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-900"
                >
                  返回上一步
                </button>

                <button
                  onClick={handleSubmit}
                  className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-black transition hover:scale-105"
                >
                  生成我的平行人生
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}