import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featuredProjects, projects } from "@/content/projects";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionLink } from "@/components/layout/SectionLink";

export function Projects() {
  const additionalProjects = projects.filter((project) => !project.featured);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section-pad border-t border-line">
      <div className="page-container">
        <SectionHeader
          index="04"
          label="Selected work"
          id="projects-title"
          title={<>A few things I've <span className="gradient-text">helped build.</span></>}
          lede="Real backend work across Laravel, WordPress, e-commerce and connected platforms. Open a case study for the details."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <FeaturedProject key={project.slug} project={project} index={index} />
          ))}
        </div>

        {additionalProjects.length > 0 && (
          <div className="mt-10 rounded-2xl border border-line bg-white/80 p-5 shadow-sm sm:p-6" data-reveal>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow">Also worked on</p>
                <p className="mt-1 text-sm text-fg-muted">More builds and integrations from my project experience.</p>
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-1 font-mono text-xs text-blue-700">{additionalProjects.length} projects</span>
            </div>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {additionalProjects.map((project) => (
                <li key={project.slug}>
                  <Link
                    to="/projects/$slug/"
                    params={{ slug: project.slug }}
                    className="group flex min-h-12 items-center justify-between gap-3 rounded-xl border border-line px-4 py-3 text-sm transition-all hover:border-blue-200 hover:bg-blue-50/70"
                  >
                    <span className="min-w-0">
                      <span className="block font-medium text-fg">{project.title}</span>
                      <span className="mt-0.5 block truncate text-xs text-fg-muted">{project.type}</span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-fg-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-6" data-reveal>
          <p className="text-sm text-fg-muted">Want to know how a particular feature was built?</p>
          <SectionLink id="contact" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-accent transition-all hover:gap-3">
            Let's talk <ArrowRight className="size-4" />
          </SectionLink>
        </div>
      </div>
    </section>
  );
}
