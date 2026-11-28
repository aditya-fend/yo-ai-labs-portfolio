import { debugCase } from "@/data/debug-case";
import { SectionHeader } from "@/components/ui/SectionHeader";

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
          index="05b"
          label="Debugging"
          title={title}
          note={`A real debugging session in ${project}, reconstructed from git history.`}
        />

        <p
          className="mt-10 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-muted"
          data-reveal
        >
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

        <div className="mt-8 grid gap-6 border-t border-line pt-6 md:grid-cols-2 lg:mt-10" data-reveal>
          <div>
            <h4 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
              Symptom
            </h4>
            <p className="mt-2.5 text-[0.8125rem] leading-[1.75] text-ink/90">
              {symptom}
            </p>
          </div>
          <div>
            <h4 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
              Root cause
            </h4>
            <p className="mt-2.5 text-[0.8125rem] leading-[1.75] text-ink/90">
              {cause}
            </p>
          </div>
        </div>

        <div className="mt-10" data-reveal>
          <h4 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
            Hypothesis
          </h4>
          <p className="mt-2.5 text-[0.8125rem] leading-[1.75] text-ink/90">
            {hypothesis}
          </p>
        </div>

        <div className="mt-10 border-t border-line pt-6 lg:mt-12" data-reveal>
          <h4 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
            Traces
          </h4>
          <ul className="mt-4 space-y-4">
            {traces.map((trace) => (
              <li key={trace.file} className="flex flex-col gap-1 sm:flex-row sm:gap-6">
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

        <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-2 lg:gap-12" data-reveal>
          <div>
            <h4 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
              Fix
            </h4>
            <p className="mt-2.5 text-[0.8125rem] leading-[1.75] text-ink/90">
              {resolution}
            </p>
          </div>
          <div>
            <h4 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
              Verification
            </h4>
            <p className="mt-2.5 text-[0.8125rem] leading-[1.75] text-ink/90">
              {verification}
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-6 lg:mt-12" data-reveal>
          <h4 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
            Commits
          </h4>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-4">
            {commits.map((commit) => (
              <li key={commit.sha}>
                <a
                  href={`${commitBase}${commit.sha}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Commit ${commit.label} — ${commit.sha} (opens in a new tab)`}
                  className="flex flex-col gap-1 transition-colors duration-300 hover:text-signal"
                >
                  <span className="font-mono text-[0.6875rem] text-ink">{commit.sha}</span>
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
