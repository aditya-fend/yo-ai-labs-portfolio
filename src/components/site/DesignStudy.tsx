import { designStudy } from "@/data/design-study";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function DesignStudy() {
  const { title, summary, decisions, rejected, tokens } = designStudy;

  return (
    <section id="design" className="section">
      <div className="wrap">
        <SectionHeader
          index="06"
          label="Design system"
          title={title}
          note={`${decisions.length} decisions · ${tokens.length} tokens · ${rejected.length} rejected`}
          mark="design"
        />

        <div className="mt-10 grid gap-8 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10" data-reveal>
          <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-muted lg:col-span-5">
            {summary}
          </p>
          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:col-span-7">
            {decisions.map((decision) => (
              <div key={decision.label}>
                <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
                  {decision.label}
                </h3>
                <p className="mt-2 text-[0.8125rem] leading-[1.7] text-ink">{decision.choice}</p>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">{decision.reason}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-8 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10" data-reveal>
          <div className="lg:col-span-7">
            <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
              Tokens
            </h3>
            <dl className="mt-3 grid gap-x-8 sm:grid-cols-2">
              {tokens.map((token) => (
                <div
                  key={token.name}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line py-2.5"
                >
                  <dt className="font-mono text-[0.8125rem] text-signal">{token.name}</dt>
                  <dd className="font-mono text-[0.8125rem] text-muted">{token.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-5">
            <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
              Rejected
            </h3>
            <ul className="mt-3 space-y-2">
              {rejected.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="font-mono text-[0.8125rem] text-faint">
                    —
                  </span>
                  <p className="text-[0.8125rem] leading-relaxed text-muted">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
