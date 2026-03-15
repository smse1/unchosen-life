import Link from "next/link";
import Navbar from "@/components/Navbar";
import BranchCard from "@/components/BranchCard";

const exampleBranches = [
  {
    title: "深造科研线",
    description: "继续深耕学术，成长更慢，但积累更厚，适合长期主义的人。",
  },
  {
    title: "工程就业线",
    description: "更早进入现实反馈回路，收入更稳定，但成长路径更依赖平台。",
  },
  {
    title: "AI 转型线",
    description: "需要经历一段高密度补课与自我怀疑期，但上限更高。",
  },
  {
    title: "创业试错线",
    description: "不稳定、风险高、成长也最快，适合愿意承受波动的人。",
  },
];

export default function ExamplePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="px-6 pb-16 pt-32">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-400">
            示例人生
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
            来看一个示例：
            <br />
            22 岁通信专业学生的平行人生
          </h1>

          <p className="max-w-3xl text-base leading-7 text-zinc-300 md:text-lg">
            这是一个示例用户：22 岁，通信专业，当前处于研究生阶段，
            正在犹豫是继续科研、转 AI、直接就业，还是尝试做自己的项目。
          </p>
        </div>
      </section>

      <section className="px-6 pb-12">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <h2 className="mb-4 text-xl font-semibold">示例用户画像</h2>
            <div className="space-y-3 text-sm leading-6 text-zinc-400">
              <p>年龄：22</p>
              <p>专业：通信工程</p>
              <p>阶段：研究生</p>
              <p>当前困惑：科研、就业、AI 转型还是创业尝试</p>
              <p>性格倾向：理性，但容易犹豫</p>
              <p>当前资源：有技术基础，但执行节奏不稳定</p>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <h2 className="mb-4 text-xl font-semibold">系统总结</h2>
            <div className="space-y-3 text-sm leading-6 text-zinc-400">
              <p>这是一个目标感较强，但容易因为选择过多而迟迟无法行动的人。</p>
              <p>他真正的问题，不是没有能力，而是总想同时保留太多可能。</p>
              <p>最需要避免的结局是：想了很多，最后却没有在任何一条线上真正起势。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-6 text-2xl font-bold md:text-3xl">
            这位用户的 4 条未来分支
          </h2>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {exampleBranches.map((branch) => (
              <BranchCard
                key={branch.title}
                title={branch.title}
                description={branch.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl rounded-3xl border border-zinc-800 bg-zinc-950 p-8 text-center">
          <h2 className="mb-4 text-2xl font-bold md:text-3xl">
            你也想看看自己的平行人生吗？
          </h2>
          <p className="mx-auto mb-6 max-w-2xl text-sm leading-7 text-zinc-400 md:text-base">
            输入你的现状，我们会基于你的目标、压力、资源和偏好，
            生成属于你的未来分支，而不是这个示例用户的结果。
          </p>

          <Link
            href="/setup"
            className="inline-block rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-black transition hover:scale-105"
          >
            开始生成我的人生路线
          </Link>
        </div>
      </section>
    </main>
  );
}