import { cn } from "@/lib/utils";

/** Single-select filter rendered as toggle buttons, with a live count for screen readers. */
export function FilterBar<T extends string>({
  label,
  options,
  value,
  onChange,
  counts,
  className,
}: {
  label: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  counts: Record<string, number>;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {options.map((option) => {
        const selected = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.id)}
            className={cn(
              "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors duration-200",
              selected
                ? "border-accent/50 bg-accent-soft text-fg"
                : "border-line bg-surface/40 text-fg-muted hover:border-line-strong hover:text-fg",
            )}
          >
            {option.label}
            <span
              className={cn("font-mono text-[0.7rem]", selected ? "text-accent" : "text-fg-subtle")}
            >
              {counts[option.id] ?? 0}
            </span>
          </button>
        );
      })}
    </div>
  );
}
