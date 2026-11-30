import { skillGroups } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHeader
          index="02"
          label="Toolkit"
          title={
            <>
              Depth first.
              <br />
              <span className="text-muted">Breadth on demand.</span>
            </>
          }
          note="The tools I reach for to take an interface from mockup to tested, shipped build."
          mark="skills"
        />

        <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className="group relative overflow-hidden bg-bg p-6 transition-colors duration-500 hover:bg-surface lg:p-7"
              data-reveal
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-signal/70 transition-transform duration-500 group-hover:scale-x-100"
              />
              <div className="flex items-baseline justify-between">
                <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink transition-colors duration-500 group-hover:text-signal">
                  {group.title}
                </h3>
                <span className="font-mono text-[0.625rem] text-faint">
                  0{index + 1}
                </span>
              </div>
              <div className="mt-6 h-px w-full bg-line transition-colors duration-500 group-hover:bg-signal/50" />
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border border-line px-2 py-1 font-mono text-[0.625rem] tracking-[0.04em] text-muted transition-[color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-signal/60 hover:text-ink group-hover:border-line-strong group-hover:text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-6 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-faint" data-reveal>
          Every project below links to a live build and its source.
        </p>
      </div>
    </section>
  );
}
