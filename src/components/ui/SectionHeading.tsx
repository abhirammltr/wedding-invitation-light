import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

interface SectionHeadingProps {
  eyebrow: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  center?: boolean;
  className?: string;
}

export function SectionHeading({ eyebrow, title, lede, center, className }: SectionHeadingProps) {
  return (
    <div className={cn("section-head flex flex-col gap-4", center && "items-center text-center", className)}>
      <span className="inline-flex w-fit items-center gap-2 rounded-full bg-moss-tint px-3.5 py-1.5 font-mono text-[0.72rem] tracking-[0.14em] text-moss-deep uppercase">
        {eyebrow}
      </span>
      <h2 className="text-[clamp(1.9rem,3vw,2.6rem)]">{title}</h2>
      {lede && <p className="max-w-[62ch] text-[1.0625rem] text-ink-soft">{lede}</p>}
    </div>
  );
}
