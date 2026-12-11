import { Link } from "@tanstack/react-router";
import { Code2, ShoppingBag, PlugZap } from "lucide-react";
import { capabilityGroups } from "@/content/capabilities";
import { projects } from "@/content/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";

const projectBySlug = new Map(projects.map((project) => [project.slug, project]));
const GROUP_ICONS = [Code2, ShoppingBag, PlugZap];

export function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="section-pad border-t border-line"
    >
      <div className="page-container">
        <SectionHeader
          index="05"
          label="Capabilities"
          id="capabilities-title"
          title="What I can take on in a backend team."
          lede="Each capability links to the projects where I've done that work."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-8">
          {capabilityGroups.map((group, groupIndex) => (
            <div
              key={group.title}
              data-reveal
              style={{ "--reveal-delay": groupIndex * 90 } as React.CSSProperties}
            >
              <div className="rounded-2xl border border-line bg-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-violet-50 text-blue-600 shadow-inner">
                  {(() => { const Icon = GROUP_ICONS[groupIndex % GROUP_ICONS.length]; return <Icon className="size-6" strokeWidth={1.7} />; })()}
                </div>
                <h3 className="text-h3">{group.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{group.summary}</p>
              </div>
              <ul className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white px-5">
                {group.items.map((item) => (
                  <li key={item.title} className="py-4 transition-transform duration-300 hover:translate-x-1">
                    <h4 className="text-[0.95rem] font-medium tracking-tight">{item.title}</h4>
                    <p className="mt-1 text-sm text-fg-muted">{item.description}</p>
                    {item.evidence.length > 0 && (
                      <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0 font-mono text-[0.7rem] text-fg-subtle">
                        <span>Seen in</span>
                        {item.evidence.map((slug, index) => {
                          const project = projectBySlug.get(slug);
                          if (!project) return null;
                          const separator = index < item.evidence.length - 1 ? "," : "";
                          return project.caseStudy ? (
                            <span key={slug}>
                              <Link
                                to="/projects/$slug/"
                                params={{ slug }}
                                className="inline-block py-[5px] text-fg-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                              >
                                {project.title}
                              </Link>
                              {separator}
                            </span>
                          ) : (
                            <span key={slug} className="text-fg-muted">
                              {project.title}
                              {separator}
                            </span>
                          );
                        })}
                      </p>
                    )}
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
