import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-zinc-900 bg-black/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-sm font-semibold tracking-[0.2em] text-white"
        >
          未选择的人生
        </Link>

        <nav className="flex items-center gap-3">
          <Link
            href="/example"
            className="rounded-xl px-4 py-2 text-sm text-zinc-300 transition hover:bg-zinc-900 hover:text-white"
          >
            看示例
          </Link>

          <Link
            href="/setup"
            className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-black transition hover:scale-105"
          >
            开始模拟
          </Link>
        </nav>
      </div>
    </header>
  );
}