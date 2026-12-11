import { useMemo, useState } from "react";
import { experienceLevels, techCategories, technologies } from "@/content/technologies";
import type { ExperienceLevel, TechCategory } from "@/content/types";
import { FilterBar } from "@/components/ui/FilterBar";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/utils";

type Filter = TechCategory | "all";

const LEVEL_STYLES: Record<ExperienceLevel, string> = {
  professional: "border-accent/35 text-accent",
  project: "border-violet/35 text-violet",
  working: "border-line-strong text-fg-muted",
};

const categoryLabel = Object.fromEntries(techCategories.map((c) => [c.id, c.label]));

export function Technologies() {
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: technologies.length };
    for (const tech of technologies) result[tech.category] = (result[tech.category] ?? 0) + 1;
    return result;
  }, []);

  const visible =
    filter === "all" ? technologies : technologies.filter((t) => t.category === filter);
  const groups = techCategories
    .filter((category) => category.id !== "all" && (filter === "all" || filter === category.id))
    .map((category) => ({
      id: category.id,
      label: category.label,
      items: visible.filter((tech) => tech.category === category.id),
    }));

  return (
    <section
      id="technologies"
      aria-labelledby="technologies-title"
      className="section-pad border-t border-line"
    >
      <div className="page-container">
        <SectionHeader
          index="02"
          label="Technologies"
          id="technologies-title"
          title="The tools I build with, and how well I know them."
          lede="No skill bars. Each technology is marked by where I have actually used it."
        />

        <div
          className="mt-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
          data-reveal
        >
          <FilterBar
            label="Filter technologies by category"
            options={techCategories}
            value={filter}
            onChange={setFilter}
            counts={counts}
          />
          <ul
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-fg-muted"
            aria-label="Experience levels"
          >
            {(Object.keys(experienceLevels) as ExperienceLevel[]).map((level) => (
              <li key={level} className="flex items-center gap-2">
                <span className={cn("size-2 rounded-full border", LEVEL_STYLES[level])}>
                  <span className="sr-only">Marker</span>
                </span>
                <span>
                  <span className="text-fg">{experienceLevels[level].label}:</span>{" "}
                  {experienceLevels[level].description}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {visible.length} technologies
          {filter === "all" ? "" : ` in ${categoryLabel[filter]}`}.
        </p>

        <div className="mt-10 space-y-10">
          {groups.map((group) => (
            <div key={group.id} role="group" aria-labelledby={`tech-group-${group.id}`}>
              <h3
                id={`tech-group-${group.id}`}
                className="flex items-baseline gap-3 font-mono text-xs tracking-wider text-fg-subtle uppercase"
              >
                {group.label}
                <span className="text-fg-subtle/70">{group.items.length}</span>
              </h3>
              <ul className="mt-4 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((tech) => (
                  <li
                    key={tech.name}
                    data-reveal
                    className="tech-glow group relative flex gap-4 border-r border-b border-line bg-white/80 p-4 transition-colors sm:p-5"
                    style={{ "--tech-glow": tech.level === "professional" ? "rgb(37 99 235 / .42)" : tech.level === "project" ? "rgb(124 58 237 / .36)" : "rgb(8 145 178 / .30)", "--reveal-delay": (group.items.indexOf(tech) % 6) * 55 } as React.CSSProperties}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 text-blue-600 shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:shadow-md sm:size-11">
                      <TechIcon name={tech.icon} />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <h4 className="text-[0.95rem] font-medium tracking-tight">{tech.name}</h4>
                        <span
                          className={cn(
                            "rounded-full border px-2 py-px font-mono text-[0.65rem] leading-4",
                            LEVEL_STYLES[tech.level],
                          )}
                        >
                          {experienceLevels[tech.level].label}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                        {tech.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
