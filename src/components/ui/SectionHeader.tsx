import type { ReactNode } from "react";
import { AsciiMark, type MarkKind } from "@/components/site/AsciiMark";

type SectionHeaderProps = {
  index: string;
  label: string;
  title: ReactNode;
  note?: string;
  mark?: MarkKind;
};

export function SectionHeader({ index, label, title, note, mark }: SectionHeaderProps) {
  return (
    <div className="group grid gap-6 lg:grid-cols-12 lg:gap-8" data-reveal>
      <div className="lg:col-span-3">
        <p className="eyebrow transition-colors duration-500 group-hover:text-ink">
          <span className="text-signal">{index}</span>
          <span className="text-faint" aria-hidden="true">/</span>
          {label}
        </p>
        {mark ? (
          <div className="mt-6" data-parallax="10">
            <AsciiMark kind={mark} />
          </div>
        ) : null}
      </div>
      <div className="lg:col-span-9">
        <h2 className="display max-w-6xl text-balance text-[clamp(2.5rem,5.2vw,5rem)]">{title}</h2>
        {note ? (
          <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">{note}</p>
        ) : null}
      </div>
    </div>
  );
}
