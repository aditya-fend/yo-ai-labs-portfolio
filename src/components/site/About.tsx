import { profile, stats } from "@/data/portfolio";
import { Asterisk } from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHeader
          index="01"
          label="About"
          title={
            <>
              Interfaces are a craft of{" "}
              <span className="serif text-signal">details.</span>
            </>
          }
          note="Spacing, state, the one pixel that's off. I care about all of it — then I write the test that keeps it that way."
          mark="about"
        />

        <div className="mt-10 grid gap-8 border-t border-line pt-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7" data-reveal>
            <p className="max-w-xl text-[1.0625rem] leading-[1.75] text-ink/90">
              {profile.bio[0]}
            </p>
            <div className="mt-10 flex items-center gap-5">
              <Asterisk className="spin-slow size-8 shrink-0 text-signal" />
              <p className="max-w-md font-mono text-[0.6875rem] uppercase leading-relaxed tracking-[0.14em] text-faint">
                Based in {profile.location} — working remote, worldwide.
              </p>
            </div>          </div>

          <div className="lg:col-span-5 lg:pl-10" data-reveal>
            <div className="hairline mb-8" />
            <p className="text-[0.9375rem] leading-[1.8] text-muted">{profile.bio[1]}</p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 font-mono text-[0.625rem] uppercase tracking-[0.14em]">
              <div>
                <dt className="text-faint">Focus</dt>
                <dd className="mt-1.5 text-ink">Complex UI</dd>
              </div>
              <div>
                <dt className="text-faint">Availability</dt>
                <dd className="mt-1.5 text-signal">{profile.availability}</dd>
              </div>
              <div>
                <dt className="text-faint">Stack</dt>
                <dd className="mt-1.5 text-ink">React · TS</dd>
              </div>
              <div>
                <dt className="text-faint">Rendering</dt>
                <dd className="mt-1.5 text-ink">SVG · Canvas</dd>
              </div>
            </dl>
          </div>
        </div>

        <dl
          className="mt-10 grid grid-cols-1 border-t border-line sm:grid-cols-3"
          data-stagger
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group flex items-baseline justify-between gap-4 border-b border-line py-6 transition-colors duration-500 hover:bg-surface/50 sm:block sm:border-b-0 sm:border-l sm:px-8 sm:py-10 sm:first:border-l-0 sm:first:pl-0"
            >
              <dt className="order-2 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-faint transition-colors duration-500 group-hover:text-signal sm:order-none sm:mt-2">
                {stat.label}
              </dt>
              <dd className="display order-1 text-6xl text-ink transition-transform duration-500 group-hover:-translate-y-1 sm:order-none sm:text-7xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
