import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/types";
import { TagList } from "@/components/ui/Tag";
import { ProjectLinks } from "./ProjectLinks";
import { ProjectVisual } from "./ProjectVisual";

export function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const headingId = `featured-${project.slug}`;

  return (
    <article aria-labelledby={headingId} data-reveal className="group/feature flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-3 shadow-panel transition-all duration-500 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-xl sm:p-4">
      <Link
        to="/projects/$slug/"
        params={{ slug: project.slug }}
        tabIndex={-1}
        aria-hidden="true"
        className="block overflow-hidden rounded-xl"
      >
        <ProjectVisual project={project} className="min-h-52 border-0 bg-[#f4f7fc] transition-transform duration-700 group-hover/feature:scale-[1.015] sm:min-h-60" />
      </Link>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-5 sm:px-3">
        <p className="eyebrow flex items-center gap-2">
          <span className="font-semibold text-accent">{String(index + 1).padStart(2, "0")}</span>
          <span className="size-1 rounded-full bg-blue-300" />
          <span>{project.type}</span>
        </p>
        <h3 id={headingId} className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
          <Link to="/projects/$slug/" params={{ slug: project.slug }} className="transition-colors hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-fg-muted">{project.summary}</p>
        <TagList items={project.stack.slice(0, 4)} className="mt-4" />
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <Link to="/projects/$slug/" params={{ slug: project.slug }} className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-all hover:gap-3">
            Explore project <ArrowUpRight className="size-4" />
          </Link>
          <ProjectLinks links={project.links?.filter((link) => link.kind !== "video")} />
        </div>
      </div>
    </article>
  );
}
