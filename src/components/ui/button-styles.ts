import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group/btn inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium tracking-tight transition-[background-color,border-color,color,transform] duration-200 ease-out active:translate-y-px disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-ink hover:bg-[#8ff3e1]",
  secondary:
    "border border-line-strong bg-surface/60 text-fg hover:border-fg-subtle hover:bg-surface-2",
  ghost: "text-fg-muted hover:text-fg hover:bg-surface-2",
};

export function buttonClasses(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

/** Arrow that nudges on hover of the parent button. */
export const buttonArrow =
  "transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5";
