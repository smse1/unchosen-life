"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Navbar from "@/components/Navbar";

const resultBranches = [
  {
    title: "深造科研线",
    description: "长期成长更稳，适合愿意忍受慢反馈、追求深度积累的人。",
    href: "/route/research",
  },
  {
    title: "稳定就业线",
    description: "更早进入现实反馈回路，收入和生活秩序更稳定。",
    href: "/route/job",
  },
  {
    title: "AI 转型线",
    description: "需要经历一段痛苦跃迁期，但这条路的上限和弹性都更高。",
    href: "/route/ai",
  },
  {
    title: "创业试错线",
    description: "风险最高、波动最大，但它会最快放大你的成长和短板。",
    href: "/route/startup",
  },
];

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

type RecommendationResult = {
  bestRoute: string;
  lowRegretRoute: string;
  highRiskRoute: string;
  warning: string;
  summaryTitle: string;
  summaryText: string[];
};

type AiProfileResult = {
  summaryTitle: string;
  summaryText: string[];
};

function getRecommendation(userProfile: UserProfile | null): RecommendationResult {
  if (!userProfile) {
    return {
      bestRoute: "AI 转型线",
      lowRegretRoute: "稳定就业线",
      highRiskRoute: "创业试错线",
      warning: "长期犹豫，在多条路之间反复横跳",
      summaryTitle: "你是一个目标感很强，但容易延迟行动的人",
      summaryText: [
        "你会认真思考很多可能性，这让你不容易做出草率决定。",
        "但另一方面，你也容易因为选项太多，而迟迟不愿意真正下注。",
        "你最需要避免的，不是选错，而是在反复比较中消耗掉行动窗口。",
      ],
    };
  }

  let researchScore = 0;
  let jobScore = 0;
  let aiScore = 0;
  let startupScore = 0;

  if (userProfile.stability === "偏稳定") {
    jobScore += 3;
    researchScore += 2;
  }
  if (userProfile.stability === "稍微偏稳定") {
    jobScore += 2;
    researchScore += 1;
    aiScore += 1;
  }
  if (userProfile.stability === "比较平衡") {
    aiScore += 2;
    researchScore += 1;
    jobScore += 1;
  }
  if (userProfile.stability === "稍微偏冒险") {
    aiScore += 2;
    startupScore += 2;
  }
  if (userProfile.stability === "偏冒险") {
    startupScore += 3;
    aiScore += 2;
  }

  if (userProfile.priority === "更看重收入") {
    jobScore += 3;
  }
  if (userProfile.priority === "更看重成长") {
    aiScore += 3;
    researchScore += 2;
  }
  if (userProfile.priority === "更看重自由") {
    startupScore += 2;
    aiScore += 1;
  }
  if (userProfile.priority === "更看重成就感") {
    researchScore += 2;
    startupScore += 1;
    aiScore += 1;
  }

  if (userProfile.feedback === "希望尽快看到反馈") {
    jobScore += 3;
    startupScore += 1;
  }
  if (userProfile.feedback === "可以接受延迟回报") {
    researchScore += 3;
    aiScore += 2;
  }

  if (userProfile.decisionStyle === "偏理性") {
    researchScore += 2;
    aiScore += 1;
  }
  if (userProfile.decisionStyle === "比较平衡") {
    aiScore += 1;
    jobScore += 1;
  }
  if (userProfile.decisionStyle === "偏感性") {
    startupScore += 2;
  }

  if (userProfile.workStyle === "更擅长独立推进") {
    startupScore += 2;
    aiScore += 1;
  }
  if (userProfile.workStyle === "比较平衡") {
    aiScore += 1;
    jobScore += 1;
  }
  if (userProfile.workStyle === "更依赖外部节奏") {
    jobScore += 2;
    researchScore += 1;
  }

  const scores = [
    { name: "深造科研线", score: researchScore },
    { name: "稳定就业线", score: jobScore },
    { name: "AI 转型线", score: aiScore },
    { name: "创业试错线", score: startupScore },
  ].sort((a, b) => b.score - a.score);

  const bestRoute = scores[0].name;

  let lowRegretRoute = "稳定就业线";
  if (userProfile.stability === "偏冒险" && userProfile.priority === "更看重成长") {
    lowRegretRoute = "AI 转型线";
  } else if (
    userProfile.feedback === "可以接受延迟回报" &&
    userProfile.decisionStyle === "偏理性"
  ) {
    lowRegretRoute = "深造科研线";
  }

  let warning = "长期犹豫，在多条路之间反复横跳";
  if (bestRoute === "创业试错线") {
    warning = "热情很高，但容易在没有结果的阶段失去耐心";
  } else if (bestRoute === "稳定就业线") {
    warning = "过早适应稳定节奏，慢慢压低了自己的野心";
  } else if (bestRoute === "深造科研线") {
    warning = "长期处在慢反馈中，开始怀疑自己的投入值不值得";
  } else if (bestRoute === "AI 转型线") {
    warning = "想学的很多，但没有用作品和输出把能力真正坐实";
  }

  let summaryTitle = "你是一个有目标感的人";
  let summaryText = [
    "你并不是没有方向，而是在认真比较不同道路的代价。",
    "真正的问题不是选择太少，而是你很难彻底放弃其他可能性。",
    "你最需要的不是更多信息，而是开始在一条路上形成真实积累。",
  ];

  if (bestRoute === "稳定就业线") {
    summaryTitle = "你更适合先把基本盘站稳";
    summaryText = [
      "你当前更需要现实反馈、秩序感和可持续的生活节奏。",
      "这不代表你没有野心，而是你更适合先稳住自己，再谈更大的跃迁。",
      "你最该警惕的是，把“暂时稳定”慢慢过成“长期停滞”。",
    ];
  } else if (bestRoute === "深造科研线") {
    summaryTitle = "你更适合走一条慢一些、但更深的路";
    summaryText = [
      "你具备接受慢反馈和长期积累的潜力。",
      "你真正的优势，可能不在短期爆发，而在持续向下挖深一个方向。",
      "你最该警惕的是，在还没到收获期之前，就提前怀疑这条路没有价值。",
    ];
  } else if (bestRoute === "AI 转型线") {
    summaryTitle = "你适合经历一次高强度的方向跃迁";
    summaryText = [
      "你并不甘心停留在当前能力边界内，这种不满足感会推着你往前走。",
      "只要你能熬过前期补课、输出和自我怀疑，你会形成新的能力身份。",
      "你最该警惕的是学了很多，却没有让这些能力落在真实作品上。",
    ];
  } else if (bestRoute === "创业试错线") {
    summaryTitle = "你更适合在真实试错里快速成长";
    summaryText = [
      "你身上更强的一面，不是求稳，而是愿意承担波动去换取成长速度。",
      "你会在真实反馈里成长很快，也会更早看清自己的短板。",
      "你最该警惕的是，热情来得快，但耐心和长期推进能力不够稳。",
    ];
  }

  return {
    bestRoute,
    lowRegretRoute,
    highRiskRoute: "创业试错线",
    warning,
    summaryTitle,
    summaryText,
  };
}

export default function ResultPage() {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [aiProfile, setAiProfile] = useState<AiProfileResult | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiError, setAiError] = useState("");

  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    }
  }, []);

  const recommendation = useMemo(() => {
    return getRecommendation(userProfile);
  }, [userProfile]);

  const handleGenerateAiProfile = async () => {
    if (!userProfile) {
      setAiError("还没有读取到用户资料，请先回到填写页。");
      return;
    }

    try {
      setLoadingAi(true);
      setAiError("");

      const res = await fetch("/api/generate-profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userProfile),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "AI 画像生成失败");
      }

      setAiProfile(data);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "发生未知错误";
      setAiError(message);
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="px-6 pb-12 pt-32">
        <div className="mx-auto max-w-5xl">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <p className="text-sm uppercase tracking-[0.3em] text-zinc-400">
              结果总览
            </p>
            <span className="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-300">
              可重新调整输入
            </span>
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
            你的平行人生
            <br />
            已生成
          </h1>

          <p className="max-w-3xl text-base leading-7 text-zinc-300 md:text-lg">
            以下是基于你当前状态生成的 4 条未来路线。
            它们没有绝对正确，只有不同代价。
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/setup"
              className="rounded-2xl bg-white px-6 py-3 text-center text-sm font-semibold text-black transition hover:scale-105"
            >
              返回修改输入
            </Link>

            <Link
              href="/setup"
              className="rounded-2xl border border-zinc-700 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-zinc-900"
            >
              重新开始测试
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 pb-10">
        <div className="mx-auto max-w-5xl rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
          <h2 className="mb-4 text-2xl font-semibold">你刚刚填写的信息</h2>

          {userProfile ? (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-zinc-800 bg-black p-5">
                <p className="mb-2 text-sm font-medium text-white">年龄</p>
                <p className="text-sm leading-6 text-zinc-400">{userProfile.age || "未填写"}</p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-black p-5">
                <p className="mb-2 text-sm font-medium text-white">当前阶段</p>
                <p className="text-sm leading-6 text-zinc-400">{userProfile.stage || "未填写"}</p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-black p-5">
                <p className="mb-2 text-sm font-medium text-white">专业 / 方向</p>
                <p className="text-sm leading-6 text-zinc-400">{userProfile.major || "未填写"}</p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-black p-5">
                <p className="mb-2 text-sm font-medium text-white">所在城市</p>
                <p className="text-sm leading-6 text-zinc-400">{userProfile.city || "未填写"}</p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-black p-5 md:col-span-2">
                <p className="mb-2 text-sm font-medium text-white">当前最重要的问题</p>
                <p className="text-sm leading-6 text-zinc-400">{userProfile.question || "未填写"}</p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-black p-5">
                <p className="mb-2 text-sm font-medium text-white">稳定 / 冒险倾向</p>
                <p className="text-sm leading-6 text-zinc-400">{userProfile.stability || "未填写"}</p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-black p-5">
                <p className="mb-2 text-sm font-medium text-white">更看重什么</p>
                <p className="text-sm leading-6 text-zinc-400">{userProfile.priority || "未填写"}</p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-black p-5">
                <p className="mb-2 text-sm font-medium text-white">反馈偏好</p>
                <p className="text-sm leading-6 text-zinc-400">{userProfile.feedback || "未填写"}</p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-black p-5">
                <p className="mb-2 text-sm font-medium text-white">决策风格</p>
                <p className="text-sm leading-6 text-zinc-400">{userProfile.decisionStyle || "未填写"}</p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-black p-5 md:col-span-2">
                <p className="mb-2 text-sm font-medium text-white">推进方式</p>
                <p className="text-sm leading-6 text-zinc-400">{userProfile.workStyle || "未填写"}</p>
              </div>
            </div>
          ) : (
            <p className="text-sm leading-6 text-zinc-400">
              还没有读取到你的输入信息。你可以先返回填写页再试一次。
            </p>
          )}
        </div>
      </section>

      <section className="px-6 pb-10">
        <div className="mx-auto max-w-5xl rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-2xl font-semibold">AI 画像分析测试</h2>

            <button
              onClick={handleGenerateAiProfile}
              disabled={loadingAi}
              className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loadingAi ? "正在生成..." : "用真实 AI 生成画像分析"}
            </button>
          </div>

          {aiError && (
            <div className="mb-6 rounded-2xl border border-red-900 bg-red-950/40 p-4 text-sm text-red-300">
              {aiError}
            </div>
          )}

          {aiProfile ? (
            <div>
              <h3 className="mb-4 text-xl font-bold">{aiProfile.summaryTitle}</h3>
              <div className="space-y-3 text-sm leading-7 text-zinc-400 md:text-base">
                {aiProfile.summaryText.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3 text-sm leading-7 text-zinc-400 md:text-base">
              <p>这里会显示 AI 根据你填写信息生成的真实画像分析。</p>
              <p>你先点击右上角的“用真实 AI 生成画像分析”按钮测试一下。</p>
            </div>
          )}
        </div>
      </section>

      <section className="px-6 pb-10">
        <div className="mx-auto max-w-5xl rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-black">
              当前主推荐路线：{recommendation.bestRoute}
            </span>
            <span className="rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-300">
              最低后悔线：{recommendation.lowRegretRoute}
            </span>
          </div>

          <h2 className="mb-4 text-2xl font-semibold">{recommendation.summaryTitle}</h2>
          <div className="space-y-3 text-sm leading-7 text-zinc-400 md:text-base">
            {recommendation.summaryText.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-10">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6">
            <h2 className="text-2xl font-bold md:text-3xl">你的 4 条未来分支</h2>
            <p className="mt-2 text-sm text-zinc-400">
              高亮卡片表示当前最适合你的路线。
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {resultBranches.map((branch) => {
              const isBest = branch.title === recommendation.bestRoute;

              return (
                <div
                  key={branch.title}
                  className={`rounded-3xl p-[1px] transition ${
                    isBest ? "bg-white" : "bg-transparent"
                  }`}
                >
                  <div
                    className={`h-full rounded-3xl border p-6 ${
                      isBest ? "border-white bg-zinc-900" : "border-zinc-800 bg-zinc-950"
                    }`}
                  >
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <h3 className="text-xl font-semibold">{branch.title}</h3>
                      {isBest && (
                        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-black">
                          推荐
                        </span>
                      )}
                    </div>

                    <p className="mb-6 text-sm leading-6 text-zinc-400">
                      {branch.description}
                    </p>

                    <Link
                      href={branch.href}
                      className={`block rounded-2xl px-4 py-3 text-center text-sm font-semibold transition ${
                        isBest
                          ? "bg-white text-black hover:scale-[1.02]"
                          : "border border-zinc-800 text-zinc-300 hover:bg-zinc-900 hover:text-white"
                      }`}
                    >
                      查看这条人生
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-2xl font-semibold">系统总结</h2>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/setup"
                className="rounded-2xl bg-white px-5 py-3 text-center text-sm font-semibold text-black transition hover:scale-105"
              >
                修改输入后重看
              </Link>

              <Link
                href="/share"
                className="rounded-2xl border border-zinc-700 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-zinc-900"
              >
                进入分享结果页
              </Link>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-zinc-800 bg-black p-5">
              <p className="mb-2 text-sm font-medium text-white">最适合你当前状态的路线</p>
              <p className="text-sm leading-6 text-zinc-400">{recommendation.bestRoute}</p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-black p-5">
              <p className="mb-2 text-sm font-medium text-white">后悔值最低的路线</p>
              <p className="text-sm leading-6 text-zinc-400">{recommendation.lowRegretRoute}</p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-black p-5">
              <p className="mb-2 text-sm font-medium text-white">风险最高的路线</p>
              <p className="text-sm leading-6 text-zinc-400">{recommendation.highRiskRoute}</p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-black p-5">
              <p className="mb-2 text-sm font-medium text-white">你最该警惕的问题</p>
              <p className="text-sm leading-6 text-zinc-400">{recommendation.warning}</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-900 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
          <p>结果页中的路线和总结用于帮助你比较不同选择的代价与可能性，而不是替你做决定。</p>
          <div className="flex gap-4">
            <Link href="/setup" className="hover:text-zinc-300">
              修改输入
            </Link>
            <Link href="/share" className="hover:text-zinc-300">
              分享结果
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}