import { processSteps } from "@/content/capabilities";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="section-pad border-t border-line bg-surface/40"
    >
      <div className="page-container">
        <SectionHeader
          index="06"
          label="How I work"
          id="process-title"
          title="From requirement to maintainable code."
          lede="The same sequence whether it is a WordPress plugin, a Laravel endpoint or a webhook flow."
        />

        <ol className="mt-14 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              className="relative border-r border-b border-line p-6 sm:p-7"
              data-reveal
              style={{ "--reveal-delay": index * 60 } as React.CSSProperties}
            >
              <p className="font-mono text-xs text-accent">
                <span aria-hidden="true" className="text-fg-subtle">
                  //{" "}
                </span>
                step {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-lg font-medium tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm text-fg-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
