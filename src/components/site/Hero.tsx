import { profile } from "@/data/portfolio";
import { ArrowUpRight, Asterisk, GitHubIcon } from "@/components/ui/icons";
import { HeroField } from "./HeroField";

const ticker = [
  "React 19",
  "TypeScript",
  "Canvas 2D",
  "SVG",
  "Next.js 16",
  "Playwright",
  "Vitest",
  "Tailwind 4",
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <HeroField />
        <div className="orb absolute -right-32 -top-40 size-[38rem] rounded-full bg-violet/20 blur-[140px]" />
        <div className="orb absolute -bottom-56 -left-40 size-[32rem] rounded-full bg-signal/[0.07] blur-[130px] [animation-delay:-9s]" />
        <div
          className="absolute inset-0 hidden opacity-40 lg:block"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to right, var(--line) 0 1px, transparent 1px calc(100% / 6))",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="wrap relative flex min-h-svh flex-col justify-between pb-8 pt-28 md:pt-32">
        <div className="rise flex flex-wrap items-center justify-between gap-4 [--rise-delay:80ms]">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-faint">
            Portfolio — 2026
            <span className="mx-2 text-line-strong">/</span>
            {profile.location}
          </p>
          <p className="flex items-center gap-2.5 rounded-full border border-line bg-bg/40 px-3.5 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted backdrop-blur-sm">
            <span className="availability-dot size-1.5 rounded-full bg-signal" />
            Available — {profile.availability}
          </p>
        </div>

        <div className="grid gap-10 py-16 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-8">
            <p className="rise eyebrow [--rise-delay:160ms]">{profile.role}</p>
            <h1 className="display rise mt-6 text-[clamp(3.9rem,12.5vw,9.5rem)] [--rise-delay:240ms]">
              <span className="block">Aditya</span>
              <span className="flex items-start gap-3">
                Fend
                <span className="mt-[0.62em] block size-[0.14em] bg-signal" aria-hidden="true" />
              </span>
            </h1>
            <p className="rise mt-8 max-w-2xl text-[clamp(1.35rem,2.6vw,2rem)] leading-[1.18] tracking-[-0.025em] text-muted [--rise-delay:340ms]">
              I turn complex interfaces into{" "}
              <span className="serif text-ink">precise, verifiable</span> code.
            </p>
          </div>

          <div className="rise flex flex-col justify-end gap-8 lg:col-span-4 lg:pl-6 [--rise-delay:440ms]">
            <div className="hairline" />
            <p className="max-w-sm text-[0.9375rem] leading-relaxed text-muted">
              {profile.subline}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className="btn btn-signal">
                Email me
                <ArrowUpRight className="btn-arrow" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                <GitHubIcon />
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="rise flex items-end justify-between gap-6 [--rise-delay:560ms]">
          <a
            href="#about"
            className="group flex items-center gap-3 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-faint transition-colors hover:text-ink"
          >
            <span className="grid size-8 place-items-center rounded-full border border-line transition-colors group-hover:border-signal group-hover:text-signal">
              <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" fill="none">
                <path d="M6 1v10M2 7l4 4 4-4" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </span>
            Scroll to explore
          </a>
          <p className="hidden font-mono text-[0.625rem] uppercase tracking-[0.18em] text-faint sm:block">
            React / TypeScript / Canvas / SVG
          </p>
        </div>
      </div>

      <div className="marquee relative border-y border-line bg-bg-deep/60 py-3.5">
        <div className="marquee-track items-center gap-8" aria-hidden="true">
          {[...ticker, ...ticker].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center gap-8 font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-muted"
            >
              {item}
              <Asterisk className="size-3 text-signal/60" />
            </span>
          ))}
        </div>
        <span className="sr-only">
          Toolkit: {ticker.join(", ")}
        </span>
      </div>
    </section>
  );
}
