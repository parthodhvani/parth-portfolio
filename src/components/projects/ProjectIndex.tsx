import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import { projectCategories, projects } from "@/content/projects";
import type { ProjectCategory } from "@/content/types";
import { FilterBar } from "@/components/ui/FilterBar";

type Filter = ProjectCategory | "all";

const categoryLabel = Object.fromEntries(projectCategories.map((c) => [c.id, c.label]));

export function ProjectIndex() {
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: projects.length };
    for (const project of projects)
      for (const category of project.categories) result[category] = (result[category] ?? 0) + 1;
    return result;
  }, []);

  const visible =
    filter === "all" ? projects : projects.filter((project) => project.categories.includes(filter));

  return (
    <div>
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between" data-reveal>
        <div>
          <h3 id="project-index-title" className="text-h3">
            All projects
          </h3>
          <p className="mt-2 text-sm text-fg-muted">
            {projects.length} projects. Filter by the kind of work.
          </p>
        </div>
        <FilterBar
          label="Filter projects by category"
          options={projectCategories}
          value={filter}
          onChange={setFilter}
          counts={counts}
        />
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} projects{filter === "all" ? "" : ` in ${categoryLabel[filter]}`}.
      </p>

      <ul aria-labelledby="project-index-title" className="mt-8 border-t border-line">
        {visible.map((project) => (
          <li
            key={project.slug}
            className="group relative grid gap-x-8 gap-y-2 border-b border-line py-6 transition-colors duration-200 md:grid-cols-12 md:items-baseline md:px-3 md:hover:bg-surface/60"
          >
            <div className="md:col-span-4">
              <h4 className="text-[1.05rem] font-medium tracking-tight">
                {project.caseStudy ? (
                  <Link
                    to="/projects/$slug/"
                    params={{ slug: project.slug }}
                    className="transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-accent"
                  >
                    {project.title}
                  </Link>
                ) : (
                  project.title
                )}
              </h4>
              <p className="mt-1 font-mono text-[0.72rem] text-fg-subtle">{project.type}</p>
            </div>
            <p className="text-sm text-fg-muted md:col-span-5">{project.summary}</p>
            <div className="flex items-start justify-between gap-4 md:col-span-3">
              <p className="font-mono text-[0.72rem] leading-5 text-fg-subtle">
                {project.stack.slice(0, 4).join(" · ")}
              </p>
              {project.caseStudy ? (
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-fg-subtle transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                />
              ) : (
                <span className="shrink-0 font-mono text-[0.65rem] text-fg-subtle">
                  Summary only
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
