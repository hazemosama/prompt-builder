"use client";
import { useMemo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { usePrompt } from "@/context/prompt";

export default function ImprovedPromptCard() {
  const { fullResult, typedResult, copied, stage, copy, skip, improvedPromptRef } = usePrompt();
  const resultText = useMemo(() => (fullResult ?? typedResult ?? ""), [fullResult, typedResult]);
  const highlight = stage === "requesting" || stage === "typing";

  async function handleCopy() {
    await copy();
  }

  return (
    <div
      id="improved-prompt"
      ref={improvedPromptRef}
      tabIndex={-1}
      className={`scroll-mt-24 rounded-2xl border bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl shadow-lg p-5 sm:p-6 transform-gpu transition-all duration-500 ease-out focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-500/15 ${highlight
          ? "border-indigo-200 shadow-xl shadow-indigo-600/10 ring-2 ring-indigo-500/20 dark:border-indigo-500/40 dark:shadow-indigo-500/10 dark:ring-indigo-500/15"
          : "border-zinc-200/80 dark:border-zinc-800/80"
        }`}
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 dark:border-zinc-800/80 bg-white/60 dark:bg-zinc-950/20 px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-semibold text-white dark:bg-indigo-500">
              2
            </span>
            Improved prompt
          </div>
          <span className="rounded-full border border-zinc-200 dark:border-zinc-700 bg-white/60 dark:bg-zinc-800/40 px-2 py-0.5 text-xs text-zinc-700 dark:text-zinc-200">
            {resultText.length} chars
          </span>
          <span className="rounded-full border border-zinc-200 dark:border-zinc-700 bg-white/60 dark:bg-zinc-800/40 px-2 py-0.5 text-xs text-zinc-700 dark:text-zinc-200">
            Markdown
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!resultText}
            title={copied ? "Copied!" : "Copy"}
            aria-label="Copy"
            className={`inline-flex items-center justify-center w-8 h-8 rounded-full border border-zinc-200 text-zinc-700 bg-white/60 backdrop-blur hover:bg-white/80 transition dark:border-zinc-700 dark:text-zinc-200 dark:bg-zinc-800/40 dark:hover:bg-zinc-800 ${copied ? "scale-95" : "scale-100"} disabled:opacity-50`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M16 1H4a2 2 0 0 0-2 2v12h2V3h12V1Zm3 4H8a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm0 14H8V7h11v12Z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => {
              const text = resultText;
              if (!text) return;
              const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = "prompt.md";
              a.click();
              URL.revokeObjectURL(url);
            }}
            disabled={!resultText}
            title="Download"
            aria-label="Download"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-zinc-200 text-zinc-700 bg-white/60 backdrop-blur hover:bg-white/80 transition dark:border-zinc-700 dark:text-zinc-200 dark:bg-zinc-800/40 dark:hover:bg-zinc-800 disabled:opacity-50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M12 16l4-4h-3V4h-2v8H8l4 4Zm8 3v-2H4v2h16Z" />
            </svg>
          </button>

        </div>
      </div>

      <div className="mb-3">
        <div className="flex items-center gap-2">
          <div className={`h-2 flex-1 rounded-full ${stage === "idle" ? "bg-zinc-200 dark:bg-zinc-800" : "bg-cyan-500 dark:bg-indigo-500"}`} />
          <div className={`h-2 flex-1 rounded-full ${stage === "requesting" || stage === "typing" || stage === "done" ? "bg-cyan-500 dark:bg-indigo-500" : "bg-zinc-200 dark:bg-zinc-800"}`} />
          <div className={`h-2 flex-1 rounded-full ${stage === "typing" || stage === "done" ? "bg-cyan-500 dark:bg-indigo-500" : "bg-zinc-200 dark:bg-zinc-800"}`} />
          <div className={`h-2 flex-1 rounded-full ${stage === "done" ? "bg-cyan-500 dark:bg-indigo-500" : "bg-zinc-200 dark:bg-zinc-800"}`} />
        </div>
        <div className="mt-2 flex justify-between text-xs text-zinc-600 dark:text-zinc-400">
          <span>Queued</span>
          <span>Calling AI</span>
          <span>Typing</span>
          <span>Ready</span>
        </div>
      </div>

      <div className="min-h-[9rem]" aria-live="polite">
        {stage === "requesting" && (
          <div className="animate-pulse space-y-2">
            <div className="h-4 w-3/4 bg-zinc-200 dark:bg-zinc-800 rounded" />
            <div className="h-4 w-2/3 bg-zinc-200 dark:bg-zinc-800 rounded" />
            <div className="h-4 w-1/2 bg-zinc-200 dark:bg-zinc-800 rounded" />
          </div>
        )}
        {stage === "idle" && !resultText && (
          <div className="rounded-xl border border-zinc-200/70 dark:border-zinc-800/70 bg-white/50 dark:bg-zinc-950/20 p-4">
            <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Ready when you are</div>
            <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Submit your idea to generate a structured prompt you can paste into any builder.
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-zinc-600 dark:text-zinc-400">
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 dark:border-zinc-800/80 bg-white/60 dark:bg-zinc-950/20 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                Pages & sections
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 dark:border-zinc-800/80 bg-white/60 dark:bg-zinc-950/20 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                Design system
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 dark:border-zinc-800/80 bg-white/60 dark:bg-zinc-950/20 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Feature checklist
              </span>
            </div>
          </div>
        )}
        <div className={`max-h-[50vh] sm:max-h-[32rem] lg:max-h-[36rem] overflow-y-auto pr-2 transition-opacity duration-300 ${stage === "requesting" ? "opacity-70" : "opacity-100"}`}>
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: (props) => <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-3" {...props} />,
              h2: (props) => <h2 className="text-lg sm:text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-2" {...props} />,
              h3: (props) => <h3 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2" {...props} />,
              p: (props) => <p className="text-sm sm:text-base text-zinc-800 dark:text-zinc-200 leading-relaxed mb-2" {...props} />,
              ul: (props) => <ul className="list-disc pl-5 text-sm sm:text-base text-zinc-800 dark:text-zinc-200 mb-2" {...props} />,
              ol: (props) => <ol className="list-decimal pl-5 text-sm sm:text-base text-zinc-800 dark:text-zinc-200 mb-2" {...props} />,
              li: (props) => <li className="mb-1" {...props} />,
              a: (props) => <a className="text-blue-600 hover:underline" {...props} />,
              code: (props) => <code className="rounded bg-zinc-100 dark:bg-zinc-800 px-1 py-0.5 font-mono text-xs sm:text-sm" {...props} />,
              pre: (props) => <pre className="rounded-lg bg-zinc-100 dark:bg-zinc-800 p-3 overflow-auto mb-3" {...props} />,
            }}
          >
            {typedResult ?? ""}
          </ReactMarkdown>
        </div>
        {stage === "typing" && (
          <span className="inline-block w-2 h-[1em] align-baseline bg-current rounded-sm animate-pulse" />
        )}
      </div>

      {stage === "typing" && (
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={skip}
            disabled={!fullResult}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-zinc-200 text-zinc-700 bg-white/60 backdrop-blur hover:bg-white/80 transition dark:border-zinc-700 dark:text-zinc-200 dark:bg-zinc-800/40 dark:hover:bg-zinc-800 disabled:opacity-50 text-sm font-medium"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M4 5v14l8-7-8-7Zm9 0v14l8-7-8-7Z" />
            </svg>
            Skip
          </button>
        </div>
      )}
    </div>
  );
}
