import type { ReactNode } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ParticleField } from "@/components/lab/ParticleField";
import { WaveformLab } from "@/components/lab/WaveformLab";
import { SvgMorph } from "@/components/lab/SvgMorph";

function LabCard({
  index,
  title,
  description,
  children,
  className = "",
}: {
  index: string;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`tile flex flex-col border border-line bg-surface/40 transition-colors duration-500 hover:border-line-strong ${className}`}
      data-reveal
      data-spotlight
    >
      <div className="flex items-start justify-between gap-4 border-b border-line p-5">
        <div>
          <h3 className="display text-[1.35rem] tracking-[-0.03em]">{title}</h3>
          <p className="mt-1.5 max-w-sm text-[0.8125rem] leading-relaxed text-muted">
            {description}
          </p>
        </div>
        <span className="mt-1 font-mono text-[0.625rem] text-faint">{index}</span>
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
}

export function Lab() {
  return (
    <section id="lab" className="section">
      <div className="wrap">
        <SectionHeader
          index="04"
          label="Canvas / SVG lab"
          title={
            <>
              Pixels, paths, and{" "}
              <span className="serif text-signal">motion.</span>
            </>
          }
          note="Three small, self-contained pieces. Real pointer input, real controls, capped work per frame — and nothing left running after unmount."
          mark="lab"
        />

        <div className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-12" data-stagger>
          <LabCard
            index="01"
            title="Particle field"
            description="Canvas 2D constellation. Pointer repels, links form inside the range you set."
            className="lg:col-span-7"
          >
            <ParticleField />
          </LabCard>

          <LabCard
            index="02"
            title="SVG morph"
            description="Ninety-six polar samples smoothed into cubic curves, interpolated between shapes."
            className="lg:col-span-5"
          >
            <SvgMorph />
          </LabCard>

          <LabCard
            index="03"
            title="Signal waveform"
            description="Layered sine waves on Canvas 2D. Change amplitude and frequency, or pause the phase."
            className="lg:col-span-12"
          >
            <WaveformLab />
          </LabCard>
        </div>

        <p
          className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-faint"
          data-reveal
        >
          <span className="size-1 bg-signal" aria-hidden="true" />
          requestAnimationFrame · DPR-aware · pauses off-screen · respects prefers-reduced-motion
        </p>
      </div>
    </section>
  );
}
