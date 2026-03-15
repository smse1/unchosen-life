"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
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

type RecommendationResult = {
  bestRoute: string;
  lowRegretRoute: string;
  highRiskRoute: string;
  warning: string;
  summaryTitle: string;
  summaryText: string[];
  strength: string;
  futureMessage: string;
};

function getRecommendation(userProfile: UserProfile | null): RecommendationResult {
  if (!userProfile) {
    return {
      bestRoute: "AI 转型线",
      lowRegretRoute: "稳定就业线",
      highRiskRoute: "创业试错线",
      warning: "长期犹豫，反复横跳",
      summaryTitle: "你是一个目标感很强，但容易延迟行动的人",
      summaryText: [
        "你会认真思考很多可能性，这让你不容易做出草率决定。",
        "但另一方面，你也容易因为选项太多，而迟迟不愿意真正下注。",
        "你最需要避免的，不是选错，而是在反复比较中消耗掉行动窗口。",
      ],
      strength: "快速重构能力",
      futureMessage: "你不是没有方向，你只是舍不得放弃其他可能性。",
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

  let warning = "长期犹豫，反复横跳";
  let strength = "快速重构能力";
  let futureMessage = "你不是没有方向，你只是舍不得放弃其他可能性。";
  let summaryTitle = "你是一个有目标感的人";
  let summaryText = [
    "你并不是没有方向，而是在认真比较不同道路的代价。",
    "真正的问题不是选择太少，而是你很难彻底放弃其他可能性。",
    "你最需要的不是更多信息，而是开始在一条路上形成真实积累。",
  ];

  if (bestRoute === "稳定就业线") {
    warning = "过早适应稳定节奏，慢慢压低了自己的野心";
    strength = "现实适应能力";
    futureMessage = "先把生活站稳，有时候比急着证明自己更重要。";
    summaryTitle = "你更适合先把基本盘站稳";
    summaryText = [
      "你当前更需要现实反馈、秩序感和可持续的生活节奏。",
      "这不代表你没有野心，而是你更适合先稳住自己，再谈更大的跃迁。",
      "你最该警惕的是，把“暂时稳定”慢慢过成“长期停滞”。",
    ];
  } else if (bestRoute === "深造科研线") {
    warning = "长期处在慢反馈中，开始怀疑自己的投入值不值得";
    strength = "深度积累能力";
    futureMessage = "慢一点，不代表你没有前进。";
    summaryTitle = "你更适合走一条慢一些、但更深的路";
    summaryText = [
      "你具备接受慢反馈和长期积累的潜力。",
      "你真正的优势，可能不在短期爆发，而在持续向下挖深一个方向。",
      "你最该警惕的是，在还没到收获期之前，就提前怀疑这条路没有价值。",
    ];
  } else if (bestRoute === "AI 转型线") {
    warning = "想学的很多，但没有用作品和输出把能力真正坐实";
    strength = "快速重构能力";
    futureMessage = "你不是不适合这条路，你只是总想等状态好了再开始。";
    summaryTitle = "你适合经历一次高强度的方向跃迁";
    summaryText = [
      "你并不甘心停留在当前能力边界内，这种不满足感会推着你往前走。",
      "只要你能熬过前期补课、输出和自我怀疑，你会形成新的能力身份。",
      "你最该警惕的是学了很多，却没有让这些能力落在真实作品上。",
    ];
  } else if (bestRoute === "创业试错线") {
    warning = "热情很高，但容易在没有结果的阶段失去耐心";
    strength = "高压试错能力";
    futureMessage = "这条路不保证成功，但会逼你快速长成另外一种人。";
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
    strength,
    futureMessage,
  };
}

function getRouteHref(bestRoute: string) {
  if (bestRoute === "深造科研线") return "/route/research";
  if (bestRoute === "稳定就业线") return "/route/job";
  if (bestRoute === "AI 转型线") return "/route/ai";
  return "/route/startup";
}

function getRouteAction(bestRoute: string) {
  if (bestRoute === "深造科研线") return "去看这条慢一些、但更深的路线";
  if (bestRoute === "稳定就业线") return "去看这条更稳、更现实的路线";
  if (bestRoute === "AI 转型线") return "去看这条高强度跃迁路线";
  return "去看这条高风险高成长路线";
}

export default function SharePage() {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    }
  }, []);

  const recommendation = useMemo(() => {
    return getRecommendation(userProfile);
  }, [userProfile]);

  const routeHref = getRouteHref(recommendation.bestRoute);
  const routeAction = getRouteAction(recommendation.bestRoute);

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="px-6 pb-12 pt-32">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-400">
            结果卡片
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
            这是你最可能走出的
            <br />
            平行人生
          </h1>

          <p className="max-w-3xl text-base leading-7 text-zinc-300 md:text-lg">
            这不是唯一答案，而是基于你当前状态生成的一条高匹配未来路线。
          </p>
        </div>
      </section>

      <section className="px-6 pb-10">
        <div className="mx-auto max-w-3xl rounded-[32px] border border-zinc-800 bg-zinc-950 p-8 shadow-2xl">
          <p className="mb-6 text-center text-sm uppercase tracking-[0.35em] text-zinc-500">
            未选择的人生
          </p>

          <div className="mb-8 text-center">
            <p className="mb-3 text-sm text-zinc-400">你的未来主分支</p>
            <div className="mb-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-black">
              主推荐路线
            </div>
            <h2 className="text-3xl font-bold md:text-4xl">{recommendation.bestRoute}</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-zinc-800 bg-black p-5">
              <p className="mb-2 text-sm font-medium text-white">你最该避免</p>
              <p className="text-sm leading-6 text-zinc-400">{recommendation.warning}</p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-black p-5">
              <p className="mb-2 text-sm font-medium text-white">你最强的潜力</p>
              <p className="text-sm leading-6 text-zinc-400">{recommendation.strength}</p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-black p-5">
              <p className="mb-2 text-sm font-medium text-white">最低后悔线</p>
              <p className="text-sm leading-6 text-zinc-400">{recommendation.lowRegretRoute}</p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-black p-5">
              <p className="mb-2 text-sm font-medium text-white">最高风险线</p>
              <p className="text-sm leading-6 text-zinc-400">{recommendation.highRiskRoute}</p>
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-zinc-800 bg-black p-6 text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-zinc-500">
              未来的你想说
            </p>
            <h3 className="text-xl font-semibold leading-9 md:text-2xl">
              {recommendation.futureMessage}
            </h3>
          </div>
        </div>
      </section>

      <section className="px-6 pb-10">
        <div className="mx-auto max-w-3xl rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
          <h2 className="mb-4 text-2xl font-semibold">下一步最适合你的动作</h2>
          <div className="space-y-3 text-sm leading-7 text-zinc-400 md:text-base">
            {recommendation.summaryText.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row">
            <Link
              href={routeHref}
              className="rounded-2xl bg-white px-6 py-3 text-center text-sm font-semibold text-black transition hover:scale-105"
            >
              {routeAction}
            </Link>

            <Link
              href="/result"
              className="rounded-2xl border border-zinc-700 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-zinc-900"
            >
              返回结果总览
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-4 sm:flex-row">
          <button className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-black transition hover:scale-105">
            保存结果卡片
          </button>

          <Link
            href="/"
            className="rounded-2xl border border-zinc-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-900"
          >
            返回首页
          </Link>

          <Link
            href="/setup"
            className="rounded-2xl border border-zinc-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-900"
          >
            再测一次
          </Link>
        </div>
      </section>

      <footer className="border-t border-zinc-900 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
          <p>分享结果页用于浓缩展示你的主推荐路线、风险提醒和下一步动作，方便你保存与对比。</p>
          <div className="flex gap-4">
            <Link href="/result" className="hover:text-zinc-300">
              返回结果
            </Link>
            <Link href="/setup" className="hover:text-zinc-300">
              再测一次
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}