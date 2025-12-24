"use client";
import { usePrompt } from "@/context/prompt";

function SectionShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`mt-12 sm:mt-16 ${className}`}>
      <div className="relative overflow-hidden rounded-3xl border border-zinc-200/70 dark:border-zinc-800/70 bg-white/40 dark:bg-zinc-950/20 backdrop-blur-xl px-4 sm:px-6 lg:px-10 py-10 sm:py-12">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-16 -top-20 h-64 w-64 rounded-full bg-indigo-400/18 blur-3xl dark:bg-indigo-500/10" />
          <div className="absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-teal-400/16 blur-3xl dark:bg-fuchsia-400/10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.04)_1px,transparent_0)] dark:bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_0)] [background-size:22px_22px] opacity-60 [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]" />
        </div>
        <div className="relative">{children}</div>
      </div>
    </section>
  );
}

function WhyGridInner() {
  return (
    <>
      <div className="text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-950/30 backdrop-blur px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
          Why it works
        </div>
        <h2 className="mt-4 text-2xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Why teams use Prompt Builder
        </h2>
        <p className="mt-3 text-sm sm:text-base text-zinc-700 dark:text-zinc-300 max-w-2xl mx-auto">
          Turn vague ideas into build‑ready briefs in seconds.
        </p>
      </div>

      <div className="mt-8 sm:mt-10 grid gap-4 sm:gap-5 md:grid-cols-3">
        <div className="group relative rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/35 backdrop-blur-xl p-5 sm:p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-600/10">
          <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/10 via-sky-500/5 to-teal-500/10" />
          </div>
          <div className="relative flex items-start gap-4">
            <div className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-sky-600 text-white shadow-lg shadow-indigo-600/20">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M3 3h8v8H3V3Zm10 0h8v8h-8V3ZM3 13h8v8H3v-8Zm10 8v-8h8v8h-8Z" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Structured output</div>
              <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
                Clear sections for pages, copy, CTAs, and constraints.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                Consistent format
              </div>
            </div>
          </div>
        </div>

        <div className="group relative rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/35 backdrop-blur-xl p-5 sm:p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-600/10">
          <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-500/10 via-indigo-500/5 to-fuchsia-500/10" />
          </div>
          <div className="relative flex items-start gap-4">
            <div className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-indigo-600 text-white shadow-lg shadow-teal-600/20">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Fast iteration</div>
              <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
                Refine multiple ideas quickly with instant feedback.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Quick re-runs
              </div>
            </div>
          </div>
        </div>

        <div className="group relative rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/35 backdrop-blur-xl p-5 sm:p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-600/10">
          <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/10 via-indigo-500/5 to-sky-500/10" />
          </div>
          <div className="relative flex items-start gap-4">
            <div className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/20">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12 2a7 7 0 0 0-7 7c0 4.418 3.582 8 7 8s7-3.582 7-8a7 7 0 0 0-7-7Zm0 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4Zm-7 9c.917-2.333 4.083-4 7-4s6.083 1.667 7 4H5Z" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Accessible by design</div>
              <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
                Built with semantic roles and live regions.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                UX-ready
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function HowItWorksInner() {
  return (
    <>
      <div className="text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-950/30 backdrop-blur px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
          How it works
        </div>
        <h2 className="mt-4 text-2xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          From idea to prompt in minutes
        </h2>
        <p className="mt-3 text-sm sm:text-base text-zinc-700 dark:text-zinc-300 max-w-2xl mx-auto">
          A simple 3‑step flow designed for speed and clarity.
        </p>
      </div>

      <div className="relative mt-8 sm:mt-10">
        <div className="pointer-events-none absolute left-0 right-0 top-8 hidden md:block">
          <div className="mx-auto h-px w-[85%] bg-gradient-to-r from-transparent via-zinc-200/80 to-transparent dark:via-zinc-800/70" />
        </div>
        <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
          <div className="group relative rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/35 backdrop-blur-xl p-5 sm:p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-600/10">
            <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500/10 via-indigo-500/5 to-teal-500/10" />
            </div>
            <div className="relative flex items-start gap-4">
              <div className="relative inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-600 to-indigo-600 text-white shadow-lg shadow-sky-600/20">
                <span className="text-xs font-semibold">1</span>
              </div>
              <div className="flex-1">
                <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Describe</div>
                <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
                  Add goals, pages, and constraints so we can infer the right structure.
                </p>
                <div className="mt-4 inline-flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                  Clear inputs
                </div>
              </div>
            </div>
          </div>

          <div className="group relative rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/35 backdrop-blur-xl p-5 sm:p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-600/10">
            <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/10 via-teal-500/5 to-fuchsia-500/10" />
            </div>
            <div className="relative flex items-start gap-4">
              <div className="relative inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-teal-600 text-white shadow-lg shadow-indigo-600/20">
                <span className="text-xs font-semibold">2</span>
              </div>
              <div className="flex-1">
                <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Refine</div>
                <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
                  Get a structured prompt with pages, design system, and implementation notes.
                </p>
                <div className="mt-4 inline-flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Build-ready
                </div>
              </div>
            </div>
          </div>

          <div className="group relative rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/35 backdrop-blur-xl p-5 sm:p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-600/10">
            <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/10 via-indigo-500/5 to-sky-500/10" />
            </div>
            <div className="relative flex items-start gap-4">
              <div className="relative inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/20">
                <span className="text-xs font-semibold">3</span>
              </div>
              <div className="flex-1">
                <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Ship</div>
                <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
                  Copy, download, and paste into your builder or hand‑off to developers.
                </p>
                <div className="mt-4 inline-flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                  Instant handoff
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function WhyAndHow() {
  return (
    <SectionShell>
      <WhyGridInner />
      <div className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-zinc-200/70 dark:border-zinc-800/70">
        <HowItWorksInner />
      </div>
    </SectionShell>
  );
}

export function WhyGrid() {
  return (
    <SectionShell>
      <WhyGridInner />
    </SectionShell>
  );
}

export function HowItWorks() {
  return (
    <SectionShell>
      <HowItWorksInner />
    </SectionShell>
  );
}

export function Testimonials() {
  return null;
}

export function CTASection() {
  const { focusIdeaInput } = usePrompt();
  function handleGetStarted() {
    focusIdeaInput();
  }
  return (
    <section className="mt-12 sm:mt-16">
      <div className="rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50 dark:bg-zinc-950/40 p-6 sm:p-10 shadow-sm">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <h3 className="text-xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Ready to turn an idea into a brief?
            </h3>
            <p className="mt-2 text-sm sm:text-base text-zinc-700 dark:text-zinc-300">
              Write a quick description, submit, and get a clean prompt you can use immediately.
            </p>
          </div>
          <div className="flex items-center w-full sm:w-auto">
            <button
              onClick={handleGetStarted}
              className="inline-flex items-center justify-center w-full sm:w-auto rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/15 transition hover:bg-indigo-700 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:bg-indigo-500 dark:hover:bg-indigo-600 dark:shadow-indigo-500/10"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
