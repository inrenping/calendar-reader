export function SiteFooter() {
  return (
    <footer className="w-full bg-zinc-50 py-4 dark:bg-zinc-950">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-x-4 text-sm text-zinc-400 dark:text-zinc-500 tracking-wide">
          <span>© 2026 incremental.icu. All rights reserved.</span>
          <span className="opacity-40">/</span>
          <div className="flex items-center gap-1">
            <span>Made with</span>
            <span>❤️</span>
            <span>by inrenping.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
