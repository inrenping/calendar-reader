import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { GitHubLink } from "./github-link";

export function DashboardHeader() {
  return (
    <header className="flex items-center justify-between py-6">
      <div className="flex items-center gap-3">
        <Image
          src="/favicon.svg"
          alt="Calendar Reader"
          width={32}
          height={32}
          className="rounded-lg"
        />
        <div>
          <Link href="/">
            <h1 className="text-lg font-semibold tracking-tight">
              我的赛历
            </h1>
          </Link>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            宁波及其周边地区马拉松路跑越野赛等信息汇总标记
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <nav className="flex items-center gap-1 mr-2">
          <Link
            href="/doc/intro"
            className="rounded-md px-3 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            订阅
          </Link>
          <Link
            href="/year"
            className="rounded-md px-3 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            年视图
          </Link>
        </nav>
        <ThemeToggle />
        <GitHubLink />
      </div>
    </header>
  );
}
