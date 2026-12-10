import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { caseStudies, getProject, getRelatedProjects, projectCategories } from "@/content/projects";
import { profile } from "@/content/profile";
import type { Project } from "@/content/types";
import { NotFound } from "./__root";
import { FlowDiagram, ProjectVisual } from "@/components/projects/ProjectVisual";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { iconForStackItem } from "@/components/projects/stack-icons";
import { SectionLink } from "@/components/layout/SectionLink";
import { TechIcon } from "@/components/ui/TechIcon";
import { buttonArrow } from "@/components/ui/button-styles";
import { useActiveSection } from "@/lib/hooks";
import { SITE_URL, absoluteUrl, pageMeta } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData, params }) => {
    const project = loaderData?.project;
    if (!project) return { meta: [{ title: `Not found | ${profile.name}` }] };
    const path = `/projects/${params.slug}/`;
    const jsonLd = [
      {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.title,
        genre: project.type,
        description: project.summary,
        url: absoluteUrl(path),
        keywords: project.stack.join(", "),
        author: { "@type": "Person", name: profile.name, url: SITE_URL },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Projects", item: absoluteUrl("/#projects") },
          { "@type": "ListItem", position: 3, name: project.title, item: absoluteUrl(path) },
        ],
      },
    ];
    return {
      ...pageMeta({
        title: `${project.title}: ${project.type} | ${profile.name}`,
        description: project.summary,
        path,
        type: "article",
      }),
      scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
    };
  },
  component: CaseStudyPage,
  notFoundComponent: NotFound,
});

const categoryLabel = Object.fromEntries(projectCategories.map((c) => [c.id, c.label]));

function sectionsFor(project: Project) {
  return [
    project.flow && { id: "architecture", label: "Architecture" },
    project.overview && { id: "overview", label: "Overview" },
    project.highlights.length > 0 && { id: "built", label: "What was built" },
    project.contribution?.length && { id: "contribution", label: "My contribution" },
    project.endpoints?.length && { id: "api", label: "API" },
    (project.images?.length ?? 0) > 1 && { id: "screens", label: "More screenshots" },
    { id: "stack", label: "Technologies" },
  ].filter((s): s is { id: string; label: string } => Boolean(s));
}

function CaseSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line pt-8">
      <h2 id={`${id}-title`} className="text-h3">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Bullets({ items, tone = "accent" }: { items: string[]; tone?: "accent" | "violet" }) {
  return (
    <ul className="space-y-3 text-fg-muted">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden="true"
            className={cn(
              "mt-[0.75em] h-px w-3.5 shrink-0",
              tone === "accent" ? "bg-accent/70" : "bg-violet/70",
            )}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function CaseStudyPage() {
  const { project } = Route.useLoaderData();
  const sections = sectionsFor(project);
  const active = useActiveSection(sections.map((s) => s.id));
  const related = getRelatedProjects(project);
  const position = caseStudies.findIndex((p) => p.slug === project.slug);
  const previous = caseStudies[(position - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(position + 1) % caseStudies.length];

  return (
    <article aria-labelledby="case-title">
      <header className="relative isolate overflow-hidden border-b border-line pt-[calc(var(--header-height)+2.5rem)] pb-12 sm:pt-[calc(var(--header-height)+3.5rem)]">
        <div
          aria-hidden="true"
          className="hairline-grid absolute inset-0 -z-10 [mask-image:radial-gradient(70%_80%_at_20%_0%,#000_20%,transparent_70%)]"
        />
        <div className="page-container">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-fg-subtle">
              <li>
                <Link
                  to="/"
                  activeOptions={{ exact: true }}
                  className="transition-colors hover:text-fg"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <SectionLink id="projects" className="transition-colors hover:text-fg">
                  Projects
                </SectionLink>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-fg-muted">
                {project.title}
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="eyebrow animate-rise text-accent">{project.type}</p>
              <h1
                id="case-title"
                className="mt-4 animate-rise text-h1"
                style={{ animationDelay: "60ms" }}
              >
                {project.title}
              </h1>
              <p
                className="mt-6 max-w-2xl animate-rise text-lede text-fg-muted"
                style={{ animationDelay: "120ms" }}
              >
                {project.summary}
              </p>
            </div>
            <dl
              className="grid animate-rise content-start gap-5 text-sm sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1"
              style={{ animationDelay: "180ms" }}
            >
              <div>
                <dt className="font-mono text-xs text-fg-subtle">Type</dt>
                <dd className="mt-1 text-fg">{project.type}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-fg-subtle">Area</dt>
                <dd className="mt-1 text-fg">
                  {project.categories.map((c) => categoryLabel[c]).join(", ")}
                </dd>
              </div>
              <div className="sm:col-span-2 lg:col-span-1">
                <dt className="font-mono text-xs text-fg-subtle">Stack</dt>
                <dd className="mt-1 text-fg">{project.stack.join(", ")}</dd>
              </div>
              {project.links?.length ? (
                <div className="sm:col-span-2 lg:col-span-1">
                  <dt className="font-mono text-xs text-fg-subtle">Links</dt>
                  <dd className="mt-1">
                    <ProjectLinks links={project.links} className="flex-col gap-y-0" />
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>
      </header>

      <div className="page-container py-12 sm:py-16">
        <div className="animate-rise" style={{ animationDelay: "220ms" }}>
          {project.flow ? (
            <figure
              id="architecture"
              aria-labelledby="architecture-title"
              className="rounded-xl border border-line bg-surface/70 p-5 sm:p-8"
            >
              <figcaption className="mb-6 flex items-center justify-between gap-3">
                <span>
                  <span id="architecture-title" className="block text-sm font-medium text-fg">
                    Architecture
                  </span>
                  <span className="mt-0.5 block font-mono text-xs text-fg-muted">
                    {project.flow.title}
                  </span>
                </span>
                <span className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.62rem] tracking-wider text-fg-subtle uppercase">
                  Diagram
                </span>
              </figcaption>
              <FlowDiagram steps={project.flow.steps} layout={project.flow.layout} size="lg" />
            </figure>
          ) : (
            <ProjectVisual project={project} />
          )}
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="On this page" className="sticky top-[calc(var(--header-height)+2rem)]">
              <p className="eyebrow">On this page</p>
              <ul className="mt-4 space-y-1 border-l border-line">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      aria-current={active === section.id ? "location" : undefined}
                      className={cn(
                        "-ml-px block border-l py-1.5 pl-4 text-sm transition-colors",
                        active === section.id
                          ? "border-accent text-fg"
                          : "border-transparent text-fg-muted hover:text-fg",
                      )}
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="max-w-3xl min-w-0 space-y-14 lg:col-span-9">
            {project.overview && (
              <CaseSection id="overview" title="Overview">
                <p className="text-lede text-fg-muted">{project.overview}</p>
              </CaseSection>
            )}

            {project.highlights.length > 0 && (
              <CaseSection id="built" title="What was built">
                <Bullets items={project.highlights} />
              </CaseSection>
            )}

            {project.contribution?.length ? (
              <CaseSection id="contribution" title="My contribution">
                <Bullets items={project.contribution} tone="violet" />
              </CaseSection>
            ) : null}

            {project.endpoints?.length ? (
              <CaseSection id="api" title="API">
                <p className="text-fg-muted">
                  Documented endpoints, authenticated with API tokens.
                </p>
                <div className="mt-6 overflow-x-auto rounded-xl border border-line">
                  <table className="w-full min-w-[30rem] text-left text-sm">
                    <thead className="bg-surface-2 font-mono text-xs text-fg-subtle">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-normal">
                          Method
                        </th>
                        <th scope="col" className="px-4 py-3 font-normal">
                          Endpoint
                        </th>
                        <th scope="col" className="px-4 py-3 font-normal">
                          Purpose
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {project.endpoints.map((endpoint) => (
                        <tr key={endpoint.path + endpoint.method}>
                          <td className="px-4 py-3">
                            <span
                              className={cn(
                                "rounded px-1.5 py-0.5 font-mono text-[0.7rem]",
                                endpoint.method === "GET"
                                  ? "bg-accent-soft text-accent"
                                  : "bg-violet-soft text-violet",
                              )}
                            >
                              {endpoint.method}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-mono text-[0.8rem] text-fg">
                            {endpoint.path}
                          </td>
                          <td className="px-4 py-3 text-fg-muted">{endpoint.purpose}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {project.requirements?.length ? (
                  <p className="mt-5 text-sm text-fg-muted">
                    <span className="font-mono text-xs text-fg-subtle">Requirements: </span>
                    {project.requirements.join(" · ")}
                  </p>
                ) : null}
              </CaseSection>
            ) : null}

            {project.images && project.images.length > 1 ? (
              <CaseSection id="screens" title="More screenshots">
                <p className="text-fg-muted">From the project's public documentation.</p>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {project.images.slice(1).map((image, index) => (
                    <figure
                      key={image.src}
                      className={cn(
                        index === 0 && "sm:col-span-2",
                        image.width < 600 && "sm:max-w-xs",
                      )}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full rounded-lg border border-line-strong"
                      />
                      <figcaption className="mt-2 font-mono text-xs text-fg-subtle">
                        {image.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </CaseSection>
            ) : null}

            <CaseSection id="stack" title="Technologies">
              <ul className="flex flex-wrap gap-2.5">
                {project.stack.map((item) => {
                  const icon = iconForStackItem(item);
                  return (
                    <li
                      key={item}
                      className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface/70 px-3 py-2 text-sm"
                    >
                      {icon && <TechIcon name={icon} className="size-4 text-fg-muted" />}
                      {item}
                    </li>
                  );
                })}
              </ul>
            </CaseSection>
          </div>
        </div>
      </div>

      <nav aria-label="More case studies" className="border-t border-line">
        <div className="page-container grid sm:grid-cols-2">
          <Link
            to="/projects/$slug/"
            params={{ slug: previous.slug }}
            className="group flex flex-col gap-1 border-b border-line py-8 sm:border-r sm:border-b-0 sm:pr-8"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs text-fg-subtle">
              <ArrowLeft
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover:-translate-x-0.5"
              />
              Previous
            </span>
            <span className="text-lg font-medium tracking-tight transition-colors group-hover:text-accent">
              {previous.title}
            </span>
          </Link>
          <Link
            to="/projects/$slug/"
            params={{ slug: next.slug }}
            className="group flex flex-col items-end gap-1 py-8 text-right sm:pl-8"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs text-fg-subtle">
              Next
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
              />
            </span>
            <span className="text-lg font-medium tracking-tight transition-colors group-hover:text-accent">
              {next.title}
            </span>
          </Link>
        </div>
      </nav>

      {related.length > 0 && (
        <section
          aria-labelledby="related-title"
          className="border-t border-line bg-surface/40 py-16 sm:py-20"
        >
          <div className="page-container">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="related-title" className="text-h3">
                Related projects
              </h2>
              <SectionLink
                id="projects"
                className="group/btn inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg"
              >
                All projects <ArrowRight aria-hidden="true" className={`size-4 ${buttonArrow}`} />
              </SectionLink>
            </div>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug} className="group relative grid grid-rows-[1fr_auto]">
                  <ProjectVisual
                    project={item}
                    className="h-full transition-colors group-hover:border-line-strong"
                  />
                  <div>
                    <p className="mt-4 font-mono text-xs text-fg-subtle">{item.type}</p>
                    <h3 className="mt-1 font-medium tracking-tight">
                      <Link
                        to="/projects/$slug/"
                        params={{ slug: item.slug }}
                        className="transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-accent"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-fg-muted">{item.summary}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
