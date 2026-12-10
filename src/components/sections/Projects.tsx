import { featuredProjects } from "@/content/projects";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { ProjectIndex } from "@/components/projects/ProjectIndex";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="section-pad border-t border-line"
    >
      <div className="page-container">
        <SectionHeader
          index="04"
          label="Projects"
          id="projects-title"
          title="Selected work: integrations, CMS backends and Laravel apps."
          lede="Where a project can't be shown publicly, a labelled diagram explains how the pieces fit together instead of a mock screenshot."
        />

        <div className="mt-16 space-y-20 lg:space-y-28">
          {featuredProjects.map((project, index) => (
            <FeaturedProject key={project.slug} project={project} index={index} />
          ))}
        </div>

        <div className="mt-24 lg:mt-32">
          <ProjectIndex />
        </div>
      </div>
    </section>
  );
}
