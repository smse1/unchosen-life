type BranchCardProps = {
  title: string;
  description: string;
};

export default function BranchCard({
  title,
  description,
}: BranchCardProps) {
  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 transition hover:-translate-y-1 hover:border-zinc-700">
      <h2 className="mb-3 text-xl font-semibold">{title}</h2>
      <p className="text-sm leading-6 text-zinc-400">{description}</p>
    </div>
  );
}