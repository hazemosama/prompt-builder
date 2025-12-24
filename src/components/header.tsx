"use client";
import { useCallback } from "react";
import { useTheme } from "next-themes";

export default function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const toggleTheme = useCallback(() => {
    const current = resolvedTheme === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    setTheme(next);
  }, [resolvedTheme, setTheme]);

  return (
    <header className="backdrop-blur bg-white/50 dark:bg-black/30 border-b border-white/30 dark:border-white/10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between">
        <div className="flex items-center gap-3 select-none" aria-label="Prompt Builder logo">
          <div className="relative">
            <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-white/70 dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 flex items-center justify-center shadow-lg">
              <svg className="h-4 w-4 sm:h-5 sm:w-5 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center shadow-md border border-white dark:border-zinc-800">
              <svg className="h-2.5 w-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-bold text-indigo-600 dark:text-indigo-400 tracking-tight">
              Prompt Builder
            </span>
            <span className="text-xs text-zinc-600 dark:text-zinc-400 font-medium tracking-wide">
              AI Powered
            </span>
          </div>
        </div>
        <button
          onClick={toggleTheme}
          role="switch"
          aria-checked={isDark}
          aria-label="Toggle theme"
          suppressHydrationWarning
          className={`relative inline-flex h-7 w-12 sm:w-14 items-center rounded-full border transition
            ${isDark ? "border-zinc-700 bg-zinc-900/60" : "border-zinc-200 bg-white/70"}
            backdrop-blur`}
        >
          <span className="absolute left-1 text-[10px]">☀️</span>
          <span className="absolute right-1 text-[10px]">🌙</span>
          <span
            suppressHydrationWarning
            className={`inline-block h-5 w-5 rounded-full bg-white dark:bg-zinc-100 transform transition
            ${isDark ? "translate-x-5 sm:translate-x-7" : "translate-x-1"} shadow`}
          />
        </button>
      </div>
    </header>
  );
}
