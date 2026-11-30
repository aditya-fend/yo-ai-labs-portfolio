import { visualStudy } from "@/data/visual-study";
import { SectionHeader } from "@/components/ui/SectionHeader";

const hairline = "border-b border-line py-2 align-top";
const micro = "font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint";

function FlowDiagram() {
  const { label, steps, branches } = visualStudy.flow;

  // Key branch edges by their source step so they read as named connectors.
  const outgoing = new Map<string, typeof branches[number][]>();
  for (const branch of branches) {
    const edges = outgoing.get(branch.from) ?? [];
    edges.push(branch);
    outgoing.set(branch.from, edges);
  }

  return (
    <ol aria-label={label} className="mt-3 border-t border-line">
      {steps.map((step, index) => {
        const edges = outgoing.get(step.id) ?? [];
        const next = steps[index + 1];

        return (
          <li key={step.id} className="py-3 sm:grid sm:grid-cols-[3rem_1fr] sm:gap-5">
            <span className={`${micro} mt-0.5 text-signal`}>{step.id}</span>
            <div>
              <p className="text-[0.875rem] font-medium text-ink">{step.title}</p>
              <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted">{step.detail}</p>

              {edges.map((branch) => (
                <p key={`${branch.from}-${branch.to}`} className="mt-2 flex items-center gap-2">
                  <span aria-hidden="true" className="font-mono text-[0.75rem] text-signal">
                    ↳
                  </span>
                  <span className="font-mono text-[0.6875rem] text-muted">
                    {branch.label} · step {branch.to}
                  </span>
                </p>
              ))}

              {next ? (
                <div className="mt-2 flex items-center gap-3" aria-hidden="true">
                  <span className="h-5 w-px bg-line-strong" />
                  <span className="font-mono text-[0.625rem] text-faint">to {next.id}</span>
                </div>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function VisualStudy() {
  const { source, observed, target, decisions, rejected, criteria } = visualStudy;

  return (
    <section id="visual-study" className="section">
      <div className="wrap">
        <SectionHeader
          index="08"
          label="Visual → spec"
          title="Measure the real thing. Then write the rule."
          note="One shipped UI, captured and measured. Values below are readings from the live DOM, not estimates."
          mark="study"
        />

        <div
          className="mt-10 grid gap-8 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10"
          data-reveal
        >
          <div className="lg:col-span-7">
            <h3 className={micro}>Source · {source.label}</h3>
            <figure className="zoom-media mt-3 border border-line bg-surface p-2 sm:p-3">
              <img
                src={source.image}
                alt="Screenshot of the first repository card in GitHub's repository list, showing repository name, Public badge, description, language, and update time."
                width={640}
                height={180}
                loading="lazy"
                className="h-auto w-full"
              />
              <figcaption className="mt-3 px-1 pb-1 font-mono text-[0.6875rem] leading-relaxed text-muted">
                Captured {source.captured} ·{" "}
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-signal"
                >
                  {source.url}
                </a>
                . {source.note}
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-5">
            <h3 className={micro}>Observed</h3>
            <table className="mt-3 w-full border-t border-line text-left text-[0.8125rem]">
              <thead>
                <tr className={`${micro} [&>th]:py-2`}>
                  <th scope="col">Element</th>
                  <th scope="col">Property</th>
                  <th scope="col">Measured</th>
                </tr>
              </thead>
              <tbody>
                {observed.map((row) => (
                  <tr key={`${row.element}-${row.property}`} className="border-t border-line">
                    <th scope="row" className={`${hairline} font-normal text-ink`}>
                      {row.element}
                    </th>
                    <td className={`${hairline} text-muted`}>{row.property}</td>
                    <td className={`${hairline} font-mono text-[0.75rem] text-ink`}>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div
          className="mt-8 grid gap-8 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10"
          data-reveal
        >
          <div className="lg:col-span-5">
            <h3 className={micro}>Target rules</h3>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {target.map((rule) => (
                <li key={rule} className="flex gap-3 text-[0.875rem] leading-relaxed text-ink/90">
                  <span aria-hidden="true" className="mt-2 size-1 shrink-0 bg-signal" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h3 className={micro}>Decisions</h3>
            <dl className="mt-3 grid gap-x-8 sm:grid-cols-2">
              {decisions.map((decision) => (
                <div key={decision.choice} className="border-t border-line py-3">
                  <dt className="font-mono text-[0.8125rem] text-ink">{decision.choice}</dt>
                  <dd className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">{decision.why}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div
          className="mt-8 grid gap-8 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10"
          data-reveal
        >
          <div className="lg:col-span-5">
            <h3 className={micro}>Rejected</h3>
            <dl className="mt-3 border-t border-line">
              {rejected.map((item) => (
                <div key={item.option} className="border-b border-line py-3">
                  <dt className="font-mono text-[0.8125rem] text-muted line-through decoration-faint">
                    {item.option}
                  </dt>
                  <dd className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">{item.why}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7">
            <h3 className={micro}>Acceptance criteria</h3>
            <ol className="mt-3 grid gap-x-10 gap-y-2.5 md:grid-cols-2">
              {criteria.map((criterion, index) => (
                <li key={criterion} className="flex gap-3">
                  <span className={`${micro} shrink-0 text-signal`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.8125rem] leading-relaxed text-ink/90">{criterion}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-8 border-t border-line pt-6" data-reveal>
          <h3 className={micro}>Flow · text diagram</h3>
          <div className="lg:grid lg:grid-cols-12 lg:gap-10">
            <div className="relative lg:col-span-4">
              <div className="scroll-mark bottom-0 left-0 size-40" aria-hidden="true" />
              <p className={`${micro} relative mt-3 leading-relaxed`}>{visualStudy.flow.label}</p>
            </div>
            <div className="lg:col-span-8">
              <FlowDiagram />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
