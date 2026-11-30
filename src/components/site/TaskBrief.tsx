import { SectionHeader } from "@/components/ui/SectionHeader";
import { SparklineCard } from "@/components/lab/SparklineCard";
import { task, maxScore } from "@/data/task";

const rising = [18, 21, 19, 24, 23, 28, 26, 31, 29, 34, 33, 38, 36, 41, 39, 44, 42, 47, 45, 50, 48, 53, 51, 56, 54, 59, 57, 62, 60, 65];
const falling = [65, 62, 64, 59, 61, 56, 58, 53, 55, 50, 52, 47, 49, 44, 46, 41, 43, 38, 40, 35, 37, 32, 34, 29, 31, 26, 28, 23, 25, 20];
const flat = Array<number>(30).fill(42);

const cells = "border-b border-line px-3 py-2 align-top";

export function TaskBrief() {
  return (
    <section id="task" className="section">
      <div className="wrap">
        <SectionHeader
          index="09"
          label="Task"
          title={
            <>
              A component, built to{" "}
              <span className="serif text-signal">the edge cases.</span>
            </>
          }
          note={`Spec, starter, and scoring below. The grader is tests/task-grader.test.ts; pass mark ${task.passMark} of ${maxScore}.`}
          mark="task"
        />

        <div className="mt-10 grid gap-8 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-7" data-reveal>
            <div>
              <h3 className="eyebrow mb-3">Brief · {task.timebox}</h3>
              <p className="max-w-2xl text-[1.0625rem] leading-relaxed text-ink">{task.brief}</p>
              <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                {task.target.summary}
              </p>
            </div>

            <div>
              <h3 className="eyebrow mb-3">Dimensions</h3>
              <table className="w-full border-t border-line text-left font-mono text-[0.75rem]">
                <tbody>
                  {task.target.dimensions.map((row) => (
                    <tr key={row.label} className="border-b border-line">
                      <th scope="row" className={`${cells} font-normal text-muted`}>
                        {row.label}
                      </th>
                      <td className={`${cells} text-ink`}>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <h3 className="eyebrow mb-3">Deliverables</h3>
              <ul className="space-y-1.5 text-[0.9375rem] leading-relaxed text-muted">
                {task.deliverables.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 size-1 shrink-0 bg-signal" aria-hidden="true" />
                    <span>{item.replace(/`/g, "")}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="eyebrow mb-3">Starter</h3>
              <pre className="overflow-x-auto border border-line bg-surface p-4 font-mono text-[0.75rem] leading-relaxed text-muted">
                <code>{task.starter}</code>
              </pre>
            </div>
          </div>

          <div className="relative space-y-6 lg:col-span-5" data-reveal>
            <div className="scroll-mark -bottom-2 right-0 size-40" aria-hidden="true" />
            <div className="relative">
              <h3 className="eyebrow mb-3">Scoring</h3>
              <table className="w-full border-t border-line text-left text-[0.8125rem]">
                <thead>
                  <tr className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-faint">
                    <th scope="col" className={cells}>Check</th>
                    <th scope="col" className={cells}>How</th>
                    <th scope="col" className={`${cells} text-right`}>Weight</th>
                  </tr>
                </thead>
                <tbody>
                  {task.criteria.map((criterion) => (
                    <tr key={criterion.id} className="align-top text-muted">
                      <td className={`${cells} text-ink`}>{criterion.check}</td>
                      <td className={cells}>{criterion.how}</td>
                      <td className={`${cells} text-right font-mono text-faint`}>{criterion.weight}</td>
                    </tr>
                  ))}
                  <tr className="font-mono text-[0.6875rem] text-ink">
                    <th scope="row" className={`${cells} text-left font-normal`}>Pass mark</th>
                    <td className={cells}>{task.passMark} / {maxScore}</td>
                    <td className={`${cells} text-right text-signal`}>{task.passMark}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="relative border-l-2 border-signal pl-4 font-mono text-[0.6875rem] leading-relaxed text-muted">
              {task.reference}
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-line pt-6" data-reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="eyebrow">Live reference</h3>
            <p className="max-w-xl text-[0.8125rem] leading-relaxed text-muted">
              Hover or tab to a point to read its raw value. Empty data, one point, and a flat
              series are the cases the grader checks first.
            </p>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3" data-stagger>
            <SparklineCard label="Positive / 30 points" value="65.0" delta={8.4} data={rising} />
            <SparklineCard label="Negative / 30 points" value="20.0" delta={-12.6} data={falling} />
            <SparklineCard label="Flat / 30 points" value="42.0" delta={0} data={flat} />
          </div>
        </div>
      </div>
    </section>
  );
}
