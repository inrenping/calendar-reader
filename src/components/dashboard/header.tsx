import Image from "next/image";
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
          <h1 className="text-lg font-semibold tracking-tight">
            宁波地区相关赛历
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            宁波及其周边地区马拉松路跑越野赛等信息汇总标记
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
          <ThemeToggle />
          <GitHubLink />
        </div>
    </header>
  );
}
