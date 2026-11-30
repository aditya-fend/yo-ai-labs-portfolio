import { debugCase } from "@/data/debug-case";
import { SectionHeader } from "@/components/ui/SectionHeader";

const micro = "font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint";

export function DebugCase() {
  const {
    title,
    project,
    projectUrl,
    symptom,
    cause,
    hypothesis,
    traces,
    resolution,
    verification,
    commits,
    commitBase,
  } = debugCase;

  return (
    <section id="debug" className="section">
      <div className="wrap">
        <SectionHeader
          index="05"
          label="Debugging"
          title={title}
          note={`A real debugging session in ${project}, reconstructed from git history.`}
          mark="debug"
        />

        <p className={`${micro} mt-10 border-t border-line pt-6`} data-reveal>
          Project /{" "}
          <a
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project} source on GitHub (opens in a new tab)`}
            className="link-underline text-signal"
          >
            {project}
          </a>
        </p>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-10" data-reveal>
          <div className="lg:col-span-6">
            <h3 className={micro}>Symptom</h3>
            <p className="mt-2 text-[0.8125rem] leading-[1.7] text-ink/90">{symptom}</p>
          </div>
          <div className="lg:col-span-6">
            <h3 className={micro}>Root cause</h3>
            <p className="mt-2 text-[0.8125rem] leading-[1.7] text-ink/90">{cause}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-8 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10" data-reveal>
          <div className="lg:col-span-5">
            <h3 className={micro}>Hypothesis</h3>
            <p className="mt-2 text-[0.8125rem] leading-[1.7] text-ink/90">{hypothesis}</p>
          </div>
          <div className="lg:col-span-7">
            <h3 className={micro}>Traces</h3>
            <ul className="mt-3 space-y-2.5">
              {traces.map((trace) => (
                <li key={trace.file} className="flex flex-col gap-0.5 sm:flex-row sm:gap-6">
                  <span className="shrink-0 font-mono text-[0.8125rem] text-signal">
                    {trace.file}
                  </span>
                  <p className="text-[0.8125rem] leading-relaxed text-ink/90">
                    {trace.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 grid gap-8 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10" data-reveal>
          <div className="lg:col-span-6">
            <h3 className={micro}>Fix</h3>
            <p className="mt-2 text-[0.8125rem] leading-[1.7] text-ink/90">{resolution}</p>
          </div>
          <div className="lg:col-span-6">
            <h3 className={micro}>Verification</h3>
            <p className="mt-2 text-[0.8125rem] leading-[1.7] text-ink/90">{verification}</p>
          </div>
        </div>

        <div className="mt-6 border-t border-line pt-6" data-reveal>
          <h3 className={micro}>Commits</h3>
          <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-3">
            {commits.map((commit) => (
              <li key={commit.sha}>
                <a
                  href={`${commitBase}${commit.sha}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Commit ${commit.label} — ${commit.sha} (opens in a new tab)`}
                  className="group flex flex-col gap-1 transition-colors duration-300 hover:text-signal"
                >
                  <span className="font-mono text-[0.6875rem] text-ink transition-transform duration-300 group-hover:translate-x-0.5">
                    {commit.sha}
                  </span>
                  <span className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-muted">
                    {commit.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
