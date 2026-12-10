import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeader({
  index,
  label,
  title,
  lede,
  id,
  className,
  children,
}: {
  index: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  /** id for the heading, referenced by the section's aria-labelledby. */
  id: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("grid gap-6 md:grid-cols-12 md:items-end md:gap-8", className)} data-reveal>
      <div className="md:col-span-7">
        <p className="eyebrow flex items-center gap-3">
          <span className="text-accent">{index}</span>
          <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
          <span>{label}</span>
        </p>
        <h2 id={id} className="mt-5 text-h2">
          {title}
        </h2>
      </div>
      {(lede || children) && (
        <div className="md:col-span-5">
          {lede && <p className="text-lede text-fg-muted">{lede}</p>}
          {children}
        </div>
      )}
    </div>
  );
}
