import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/content/types";
import { TagList } from "@/components/ui/Tag";
import { buttonArrow } from "@/components/ui/button-styles";
import { cn } from "@/lib/utils";
import { ProjectLinks } from "./ProjectLinks";
import { ProjectVisual } from "./ProjectVisual";

export function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;
  const headingId = `featured-${project.slug}`;

  return (
    <article
      aria-labelledby={headingId}
      className="group/feature grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
      data-reveal
    >
      <Link
        to="/projects/$slug/"
        params={{ slug: project.slug }}
        tabIndex={-1}
        aria-hidden="true"
        className={cn(
          "block transition-transform duration-500 ease-out group-hover/feature:-translate-y-1 lg:col-span-7",
          reversed && "lg:order-2",
        )}
      >
        <ProjectVisual
          project={project}
          className="transition-[border-color] duration-300 group-hover/feature:border-line-strong"
        />
      </Link>

      <div className={cn("lg:col-span-5", reversed && "lg:order-1")}>
        <p className="eyebrow flex items-center gap-3">
          <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
          <span>{project.type}</span>
        </p>
        <h3 id={headingId} className="mt-4 text-h2">
          <Link
            to="/projects/$slug/"
            params={{ slug: project.slug }}
            className="transition-colors hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-4 text-fg-muted">{project.summary}</p>
        <ul className="mt-5 space-y-2 text-sm text-fg-muted">
          {project.highlights.slice(0, 3).map((point) => (
            <li key={point} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent/70" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <TagList items={project.stack} className="mt-6" />
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            to="/projects/$slug/"
            params={{ slug: project.slug }}
            className="group/btn inline-flex min-h-10 items-center gap-2 text-sm font-medium text-fg transition-colors hover:text-accent"
          >
            Read case study<span className="sr-only">: {project.title}</span>
            <ArrowRight aria-hidden="true" className={`size-4 ${buttonArrow}`} />
          </Link>
          <ProjectLinks links={project.links?.filter((link) => link.kind !== "video")} />
        </div>
      </div>
    </article>
  );
}
