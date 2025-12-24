import Header from "@/components/header";
import IdeaInputCard from "@/components/idea-input-card";
import ImprovedPromptCard from "@/components/improved-prompt-card";
import { WhyAndHow, CTASection } from "@/components/sections";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-10 sm:pb-12">
        <div className="mb-7 sm:mb-10 relative text-center">
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute left-1/2 -top-24 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-indigo-400/25 blur-3xl dark:bg-indigo-500/15" />
            <div className="absolute -left-10 top-8 h-56 w-56 rounded-full bg-sky-400/25 blur-3xl dark:bg-sky-400/10 animate-pulse" />
            <div className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl dark:bg-fuchsia-400/10 animate-pulse" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.05)_1px,transparent_0)] dark:bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_0)] [background-size:22px_22px] opacity-60 [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]" />
          </div>

          <div className="mx-auto max-w-3xl">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-950/30 backdrop-blur px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              Idea → Prompt → Build
            </div>

            <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight leading-[1.05] text-zinc-900 dark:text-zinc-50">
              Turn your rough idea into a{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-sky-600 to-teal-600 dark:from-indigo-400 dark:via-sky-300 dark:to-teal-300 bg-clip-text text-transparent">
                build‑ready prompt
              </span>
            </h1>

            <p className="mt-3 mx-auto max-w-2xl text-sm sm:text-base text-zinc-700 dark:text-zinc-300">
              Write your website idea and instantly receive a professional, build‑ready prompt.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 dark:border-zinc-800/80 bg-white/60 dark:bg-zinc-950/20 backdrop-blur px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 dark:bg-indigo-400" />
                Markdown output
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 dark:border-zinc-800/80 bg-white/60 dark:bg-zinc-950/20 backdrop-blur px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Copy & download
              </div>
            </div>
          </div>
        </div>

        <section className="relative">
          <div className="space-y-5 sm:space-y-6">
            <IdeaInputCard minChars={20} />
            <div aria-hidden className="relative h-8 sm:h-10">
              <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-zinc-200/80 to-transparent dark:via-zinc-800/70" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-indigo-600 shadow-[0_0_0_6px_rgba(99,102,241,0.12)] dark:bg-indigo-400 dark:shadow-[0_0_0_6px_rgba(129,140,248,0.12)]" />
            </div>
            <ImprovedPromptCard />
          </div>
        </section>

        <WhyAndHow />
        <CTASection />
      </main>
      <footer className="mt-12 border-t border-zinc-200/70 dark:border-zinc-800/70 bg-zinc-50/70 dark:bg-zinc-950/40">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-7 text-sm text-zinc-600 dark:text-zinc-400 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>© {new Date().getFullYear()} Prompt Builder. All rights reserved.</div>
          <div className="text-xs text-zinc-500 dark:text-zinc-500">Built for fast, structured handoffs</div>
        </div>
      </footer>
    </div>
  );
}
