import { ArrowDown, ArrowRight } from "lucide-react";
import type { FlowStep, Project } from "@/content/types";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/utils";

const KIND_STYLES: Record<FlowStep["kind"], { box: string; icon: string }> = {
  source: { box: "border-line-strong bg-surface-2/80", icon: "text-fg-muted" },
  service: { box: "border-accent/45 bg-accent-soft", icon: "text-accent" },
  store: { box: "border-violet/40 bg-violet-soft", icon: "text-violet" },
  target: { box: "border-line-strong bg-surface-2/80", icon: "text-fg-muted" },
};

function Badge({ children }: { children: string }) {
  return (
    <span className="rounded border border-line bg-bg/70 px-1.5 py-0.5 font-mono text-[0.62rem] tracking-wider text-fg-subtle uppercase">
      {children}
    </span>
  );
}

type Size = "md" | "lg";

/**
 * Responsive variants: "md" diagrams sit inside cards and respond to the card width
 * (container queries); "lg" diagrams span the case-study page and respond to the viewport.
 */
const wide = {
  md: {
    row: "@xl:flex-row @xl:items-stretch",
    item: "@xl:flex-1 @xl:flex-row @xl:gap-2",
    box: "@xl:flex-col @xl:items-center @xl:justify-center @xl:gap-1.5 @xl:py-3.5 @xl:text-center",
    text: "@xl:items-center",
    down: "@xl:hidden",
    right: "@xl:block",
    grid: "@md:grid-cols-2",
  },
  lg: {
    row: "md:flex-row md:items-stretch",
    item: "md:flex-1 md:flex-row md:gap-2",
    box: "md:flex-col md:items-center md:justify-center md:gap-2 md:px-3 md:py-5 md:text-center",
    text: "md:items-center",
    down: "md:hidden",
    right: "md:block",
    grid: "sm:grid-cols-2 lg:grid-cols-4",
  },
};

function StepBox({ step, size }: { step: FlowStep; size: Size }) {
  const styles = KIND_STYLES[step.kind];
  return (
    <div
      className={cn(
        "flex h-full w-full min-w-0 items-center gap-3 rounded-lg border px-3 py-2.5 text-left",
        wide[size].box,
        styles.box,
      )}
    >
      {step.icon && <TechIcon name={step.icon} className={cn("size-4 shrink-0", styles.icon)} />}
      <div className={cn("flex min-w-0 flex-1 flex-col", wide[size].text)}>
        <p
          className={cn(
            "font-medium tracking-tight text-fg",
            size === "lg" ? "text-sm" : "text-[0.8rem]",
          )}
        >
          {step.label}
        </p>
        <p
          className={cn("leading-snug text-fg-muted", size === "lg" ? "text-xs" : "text-[0.7rem]")}
        >
          {step.detail}
        </p>
      </div>
    </div>
  );
}

export function FlowDiagram({
  steps,
  layout = "sequence",
  size = "md",
  className,
}: {
  steps: FlowStep[];
  layout?: "sequence" | "modules";
  size?: Size;
  className?: string;
}) {
  if (layout === "modules") {
    return (
      <ul className={cn("grid gap-2", wide[size].grid, className)}>
        {steps.map((step) => (
          <li key={step.label}>
            <StepBox step={step} size={size} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ol className={cn("flex flex-col items-stretch gap-1.5", wide[size].row, className)}>
      {steps.map((step, index) => (
        <li key={step.label} className={cn("flex flex-col items-center gap-1.5", wide[size].item)}>
          <StepBox step={step} size={size} />
          {index < steps.length - 1 && (
            <span aria-hidden="true" className="self-center text-fg-subtle">
              <ArrowDown className={cn("size-3.5", wide[size].down)} />
              <ArrowRight className={cn("hidden size-3.5", wide[size].right)} />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

function EndpointList({ endpoints }: { endpoints: NonNullable<Project["endpoints"]> }) {
  return (
    <ul className="w-full max-w-md space-y-2 font-mono text-[0.72rem] @md:text-[0.78rem]">
      {endpoints.map((endpoint) => (
        <li
          key={endpoint.method + endpoint.path}
          className="flex items-center gap-3 rounded-lg border border-line-strong bg-bg/70 px-3 py-2.5"
        >
          <span
            className={cn(
              "w-11 shrink-0 rounded px-1.5 py-0.5 text-center text-[0.65rem]",
              endpoint.method === "GET"
                ? "bg-accent-soft text-accent"
                : "bg-violet-soft text-violet",
            )}
          >
            {endpoint.method}
          </span>
          <span className="shrink-0 text-fg">{endpoint.path}</span>
          <span className="ml-auto hidden min-w-0 truncate text-fg-subtle @2xl:block">
            {endpoint.purpose}
          </span>
        </li>
      ))}
    </ul>
  );
}

function StackLayers({ stack }: { stack: string[] }) {
  return (
    <ul className="flex w-full max-w-xs flex-col gap-1.5">
      {stack.map((item, index) => (
        <li
          key={item}
          className={cn(
            "rounded-md border px-3 py-2 text-center font-mono text-[0.75rem]",
            index === 0
              ? "border-accent/45 bg-accent-soft text-fg"
              : "border-line-strong bg-surface-2/80 text-fg-muted",
          )}
          style={{ marginInline: `${(stack.length - 1 - index) * 5}%` }}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function visualKind(project: Project) {
  if (project.images?.length) return "screenshot" as const;
  if (project.endpoints?.length) return "api" as const;
  if (project.flow) return "diagram" as const;
  return "stack" as const;
}

const LABELS = { screenshot: "Screenshot", api: "API", diagram: "Diagram", stack: "Stack" };

/**
 * Card visual for a project. Real screenshots are used when they exist; otherwise a
 * labelled diagram built from documented facts, never a mock screenshot.
 */
export function ProjectVisual({ project, className }: { project: Project; className?: string }) {
  const kind = visualKind(project);
  const image = project.images?.[0];
  const caption =
    kind === "screenshot"
      ? image!.caption
      : kind === "api"
        ? "Documented REST endpoints"
        : kind === "diagram"
          ? project.flow!.title
          : "Technology stack";

  return (
    <div
      className={cn(
        "@container relative flex min-h-52 flex-col overflow-hidden rounded-xl border border-line bg-surface sm:min-h-60",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="hairline-grid absolute inset-0 [mask-image:radial-gradient(90%_80%_at_50%_40%,#000,transparent)]"
      />
      <div className="relative flex items-center justify-between gap-3 px-4 pt-3.5">
        <p className="truncate font-mono text-[0.7rem] text-fg-subtle">{caption}</p>
        <Badge>{LABELS[kind]}</Badge>
      </div>

      <div className="relative flex flex-1 items-center justify-center p-4 @md:p-6">
        {kind === "screenshot" && image && (
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-md border border-line-strong shadow-lift"
          />
        )}
        {kind === "api" && <EndpointList endpoints={project.endpoints!} />}
        {kind === "diagram" && (
          <FlowDiagram
            steps={project.flow!.steps}
            layout={project.flow!.layout}
            className="w-full"
          />
        )}
        {kind === "stack" && <StackLayers stack={project.stack.slice(0, 5)} />}
      </div>
    </div>
  );
}
