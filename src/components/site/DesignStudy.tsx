import { designStudy } from "@/data/design-study";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function DesignStudy() {
  const { title, summary, decisions, rejected, tokens } = designStudy;

  return (
    <section id="design" className="section">
      <div className="wrap">
        <SectionHeader
          index="05c"
          label="Design system"
          title={title}
          note={`${decisions.length} decisions · ${tokens.length} tokens · ${rejected.length} rejected`}
        />

        <p
          className="mt-10 max-w-2xl text-[0.9375rem] leading-relaxed text-muted"
          data-reveal
        >
          {summary}
        </p>

        <div
          className="mt-10 grid gap-6 border-t border-line pt-6 md:grid-cols-2 lg:mt-12 lg:gap-12"
          data-reveal
        >
          {decisions.map((decision) => (
            <div key={decision.label}>
              <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
                {decision.label}
              </h3>
              <p className="mt-2.5 text-[0.8125rem] leading-[1.75] text-ink">
                {decision.choice}
              </p>
              <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">
                {decision.reason}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-line pt-6 lg:mt-12" data-reveal>
          <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
            Tokens
          </h3>
          <dl className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {tokens.map((token) => (
              <div
                key={token.name}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line py-3"
              >
                <dt className="font-mono text-[0.8125rem] text-signal">{token.name}</dt>
                <dd className="font-mono text-[0.8125rem] text-muted">{token.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-10 border-t border-line pt-6 lg:mt-12" data-reveal>
          <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
            Rejected
          </h3>
          <ul className="mt-4 space-y-3">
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
    </section>
  );
}
