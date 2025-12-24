"use client";
import { useMemo } from "react";
import { usePrompt } from "@/context/prompt";

export default function IdeaInputCard({ minChars = 20 }: { minChars?: number }) {
  const { idea, setIdea, error, setError, loading, refine, ideaInputRef } = usePrompt();
  const isValid = useMemo(() => idea.trim().length >= minChars, [idea, minChars]);

  async function handleSubmit() {
    if (!isValid) {
      setError(`Please write a clearer idea (min ${minChars} characters)`);
      return;
    }
    await refine();
  }

  return (
    <div
      className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl shadow-lg p-5 sm:p-6 transition-all duration-300 ease-out hover:shadow-xl focus-within:shadow-xl focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-200 dark:focus-within:border-indigo-500/40"
      aria-busy={loading}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 dark:border-zinc-800/80 bg-white/60 dark:bg-zinc-950/20 px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-semibold text-white dark:bg-indigo-500">
              1
            </span>
            Describe your website idea
          </div>
          <div className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
            Tip: More details = stronger prompt (pages, audience, goals, must‑haves).
          </div>
        </div>
        <div className="mt-2 hidden sm:block text-xs text-zinc-500 dark:text-zinc-400">
          Tip: <span className="font-semibold text-zinc-700 dark:text-zinc-200">Ctrl/⌘ + Enter</span>
        </div>
      </div>

      <label htmlFor="idea-input" className="sr-only">
        Your idea
      </label>
      <textarea
        id="idea-input"
        ref={ideaInputRef}
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        placeholder="Example: A house cleaning service website with pricing page, fast booking form, and WhatsApp contact"
        className="mt-3 sm:mt-4 h-32 sm:h-40 md:h-44 w-full resize-none rounded-xl border border-zinc-200/80 bg-white/80 p-3 sm:p-4 text-zinc-900 outline-none ring-2 ring-transparent transition-shadow duration-300 focus:border-indigo-300 focus:ring-indigo-200/70 focus:shadow-[0_0_0_6px_rgba(99,102,241,0.10)] dark:border-zinc-800/80 dark:bg-zinc-950/40 dark:text-zinc-50 dark:focus:border-indigo-500/60 dark:focus:ring-indigo-500/20"
        aria-invalid={!isValid}
        aria-describedby="idea-help"
        onKeyDown={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
            e.preventDefault();
            handleSubmit();
          }
        }}
      />

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
          <span id="idea-help">{idea.trim().length}/{minChars} minimum</span>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="inline-flex items-center justify-center w-full sm:w-auto rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/15 transition hover:bg-indigo-700 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:opacity-50 dark:bg-indigo-500 dark:hover:bg-indigo-600 dark:shadow-indigo-500/10"
          >
            {loading ? "Refining..." : "Improve my prompt"}
          </button>
        </div>
      </div>

      {error && (
        <div
          className="mt-3 rounded-lg bg-red-50/70 p-3 text-sm text-red-700 dark:bg-red-900/40 dark:text-red-200"
          role="alert"
          aria-live="assertive"
        >
          {error}
        </div>
      )}
    </div>
  );
}
