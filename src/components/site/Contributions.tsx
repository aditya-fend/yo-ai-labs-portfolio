import { contributions, profile } from "@/data/portfolio";
import { ArrowUpRight } from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Contributions() {
  return (
    <section id="open-source" className="section">
      <div className="wrap">
        <SectionHeader
          index="06"
          label="Open source"
          title={
            <>
              Reading other people&apos;s code.
              <br />
              <span className="text-muted">Leaving it better.</span>
            </>
          }
          note="Contributions to projects I use, learn from, or want to keep healthy."
        />

        <div className="mt-14 border-t border-line lg:mt-20" data-reveal>
          {contributions.map((item, index) => (
            <a
              key={item.repo}
              href={item.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.name} — open source repository (opens in a new tab)`}
              className="group flex items-start justify-between gap-6 border-b border-line py-6 transition-colors duration-300 hover:bg-surface/60 sm:items-center sm:py-7"
            >
              <span className="mt-1 w-7 shrink-0 font-mono text-[0.625rem] text-faint sm:mt-0">
                0{index + 1}
              </span>
              <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10">
                <h3 className="display text-2xl tracking-[-0.03em] transition-colors duration-300 group-hover:text-signal sm:w-[38%] sm:text-[1.75rem]">
                  {item.name}
                </h3>
                <p className="text-[0.8125rem] leading-relaxed text-muted sm:flex-1">
                  {item.description}
                </p>
              </div>
              <ArrowUpRight className="mt-1 shrink-0 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal sm:mt-0" />
            </a>
          ))}
        </div>

        <p className="mt-6 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-faint" data-reveal>
          More on{" "}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline text-ink"
          >
            github.com/{profile.githubUser}
          </a>
        </p>
      </div>
    </section>
  );
}
