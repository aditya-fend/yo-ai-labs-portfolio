import type { ReactNode } from "react";

type SectionHeaderProps = {
  index: string;
  label: string;
  title: ReactNode;
  note?: string;
};

export function SectionHeader({ index, label, title, note }: SectionHeaderProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8" data-reveal>
      <div className="lg:col-span-3">
        <p className="eyebrow">
          {index} / {label}
        </p>
      </div>
      <div className="lg:col-span-9">
        <h2 className="display max-w-4xl text-[clamp(2.5rem,5.2vw,4.25rem)]">{title}</h2>
        {note ? (
          <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-muted">{note}</p>
        ) : null}
      </div>
    </div>
  );
}
