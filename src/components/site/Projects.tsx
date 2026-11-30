import type { CSSProperties } from "react";
import { projects, type Project, type ProjectVerify } from "@/data/portfolio";
import { ArrowUpRight, GitHubIcon } from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/SectionHeader";

function host(url?: string) {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

function ProjectLinks({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <div className={`flex items-center gap-4 ${compact ? "" : "flex-wrap"}`}>
      {project.live ? (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} — live site (opens in a new tab)`}
          className="group/link flex items-center gap-1.5 text-[0.8125rem] font-medium text-ink"
        >
          <span className="link-underline">Live site</span>
          <ArrowUpRight className="btn-arrow transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </a>
      ) : null}
      {project.repo ? (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} — source on GitHub (opens in a new tab)`}
          className="flex items-center gap-1.5 text-[0.8125rem] text-muted transition-colors hover:text-ink"
        >
          <GitHubIcon className="size-3.5" />
          Source
        </a>
      ) : null}
    </div>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="tag rounded-full border border-line px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.02em] text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function Highlights({ items, accent }: { items: string[]; accent: string }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[0.8125rem] leading-snug text-muted">
          <span
            className="mt-[0.45rem] size-1 shrink-0"
            style={{ backgroundColor: accent }}
            aria-hidden="true"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

function StepText({ text }: { text: string }) {
  const parts = text.split("`");
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <code key={i} className="font-mono text-[0.6875rem] text-ink">
            {part}
          </code>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function Verify({ verify }: { verify: ProjectVerify }) {
  const match = /^(pass|fail)\s*[—–-]\s*/i.exec(verify.result);
  const pass = match?.[1].toLowerCase() !== "fail";
  const detail = match ? verify.result.slice(match[0].length) : verify.result;

  return (
    <div className="border-t border-line pt-4">
      <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-faint">Verify</p>
      <p className="mt-2.5 text-[0.8125rem] leading-snug text-muted">{verify.expected}</p>

      <details className="group mt-3 border-t border-line pt-3">
        <summary className="flex cursor-pointer list-none items-center gap-2 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
          <span
            aria-hidden="true"
            className="text-[0.75rem] leading-none transition-transform duration-300 group-open:rotate-90"
            style={{ color: "var(--accent)" }}
          >
            ›
          </span>
          Steps
          <span className="ml-auto text-[0.5625rem] text-faint">{verify.steps.length}</span>
        </summary>
        <ol className="mt-3 space-y-2">
          {verify.steps.map((step, i) => (
            <li key={step} className="flex gap-2.5 text-[0.75rem] leading-snug text-muted">
              <span
                aria-hidden="true"
                className="font-mono text-[0.625rem] leading-[1.4] tabular-nums"
                style={{ color: "var(--accent)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <StepText text={step} />
              </span>
            </li>
          ))}
        </ol>
      </details>

      <p className="mt-3 flex items-start gap-2 border-t border-line pt-3 text-[0.75rem] leading-snug text-muted">
        <span
          className="mt-px shrink-0 rounded-full border px-1.5 py-0.5 font-mono text-[0.5625rem] uppercase tracking-[0.12em]"
          style={
            pass
              ? {
                  color: "var(--accent)",
                  borderColor: "var(--accent)",
                  backgroundColor: "color-mix(in srgb, var(--accent) 14%, transparent)",
                }
              : { color: "var(--faint)", borderColor: "var(--line-strong)" }
          }
        >
          {pass ? "Pass" : "Fail"}
        </span>
        <span>{detail}</span>
      </p>
    </div>
  );
}

export function Projects() {
  const [featured, ...rest] = projects;
  const featuredStyle = { "--accent": featured.accent } as CSSProperties;

  return (
    <section id="work" className="section">
      <div className="wrap">
        <SectionHeader
          index="03"
          label="Selected work"
          title={
            <>
              {projects.length} builds.
              <br />
              <span className="serif text-signal">Shipped</span> and inspectable.
            </>
          }
          note="Source you can read, plus the exact steps to check each claim. IntentShield and WorkSpace Pro run locally only; their deploys are offline."
          mark="work"
        />

        <article
          className="project-card mt-10 p-6 sm:p-9 lg:p-12"
          style={featuredStyle}
          data-reveal
          data-spotlight
        >
          <span className="rail" aria-hidden="true" />
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[0.625rem] uppercase tracking-[0.16em]">
                <span className="index">01 — Featured</span>
                <span className="text-faint">{featured.role}</span>
              </div>

              <h3 className="display mt-6 text-balance text-[clamp(2.75rem,6vw,5.25rem)]">
                {featured.name}
              </h3>
              <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
                {featured.summary}
              </p>
              <div className="mt-6">
                <Stack items={featured.stack} />
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 lg:mt-auto">
                <ProjectLinks project={featured} />
                {host(featured.live) ? (
                  <span className="hidden font-mono text-[0.625rem] text-faint sm:block">
                    {host(featured.live)}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-line lg:pl-10">
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-faint">
                What I built
              </p>
              <div className="mt-5">
                <Highlights items={featured.highlights} accent={featured.accent} />
              </div>
              <div className="mt-8 flex items-center gap-3">
                <span
                  className="h-px w-8"
                  style={{ backgroundColor: featured.accent }}
                  aria-hidden="true"
                />
                <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-faint">
                  Intent → review → EIP-712 signature
                </span>
              </div>
              <div className="mt-8">
                <Verify verify={featured.verify} />
              </div>
            </div>
          </div>
        </article>

        <div className="mt-5 grid gap-5 md:grid-cols-2" data-stagger>
          {rest.map((project, index) => (
            <article
              key={project.slug}
              className="project-card flex h-full flex-col p-6 sm:p-7"
              style={{ "--accent": project.accent } as CSSProperties}
              data-reveal
              data-spotlight
            >
              <span className="rail" aria-hidden="true" />
              <div className="flex items-baseline justify-between gap-3 font-mono text-[0.625rem] uppercase tracking-[0.16em]">
                <span className="index">0{index + 2}</span>
                <span className="text-faint">{project.role}</span>
              </div>

              <h3 className="display mt-5 text-[1.75rem] leading-[1.05] sm:text-[2rem]">
                {project.name}
              </h3>
              <p className="mt-3 text-[0.8125rem] leading-relaxed text-muted">
                {project.summary}
              </p>

              <div className="mt-5">
                <Stack items={project.stack} />
              </div>

              <div className="mt-6 flex-1 border-t border-line pt-5">
                <Highlights items={project.highlights} accent={project.accent} />
              </div>

              <div className="mt-6">
                <Verify verify={project.verify} />
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
                <ProjectLinks project={project} compact />
                {host(project.live) ? (
                  <span className="hidden font-mono text-[0.5625rem] text-faint lg:block">
                    {host(project.live)}
                  </span>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
