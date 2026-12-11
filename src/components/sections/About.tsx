import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formatMonthYear } from "@/lib/dates";

export function About() {
  const current = experience.find((item) => item.end === null);

  const facts = [
    { term: "Based in", value: profile.location },
    current && { term: "Current role", value: `${current.role}, ${current.company}` },
    { term: "Building since", value: formatMonthYear(profile.careerStart.slice(0, 7)) },
    {
      term: "Education",
      value: `${education.degree.replace("B.E. in ", "B.E. ")}, ${education.institution.replace("Government Engineering College", "GEC")}`,
    },
    { term: "Focus", value: "PHP, Laravel, WordPress, e-commerce integrations" },
  ].filter((fact): fact is { term: string; value: string } => Boolean(fact));

  return (
    <section id="about" aria-labelledby="about-title" className="section-pad border-t border-line">
      <div className="page-container">
        <SectionHeader
          index="01"
          label="About"
          id="about-title"
          title={
            <>
              Backend-first, <span className="text-fg-subtle">with the whole site in mind.</span>
            </>
          }
        />

        <div className="mt-12 grid gap-8 md:grid-cols-12 md:gap-8">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-white p-6 shadow-panel md:col-span-4" data-reveal>
            <div aria-hidden="true" className="absolute -right-16 -top-16 size-56 rounded-full bg-blue-100 blur-3xl" />
            <div className="relative flex h-full flex-col items-center justify-center text-center">
              <div className="relative mb-5">
                <span className="absolute -inset-3 rounded-full bg-gradient-to-br from-blue-200 via-violet-200 to-cyan-100 blur-xl opacity-80" />
                <img
                  src="https://avatars.githubusercontent.com/u/127200662?v=4"
                  alt="Parth Odhavani GitHub profile avatar"
                  width={176}
                  height={176}
                  loading="lazy"
                  decoding="async"
                  className="relative size-36 rounded-full border-4 border-white object-cover shadow-xl sm:size-44"
                />
                <span className="absolute bottom-2 right-2 size-5 rounded-full border-4 border-white bg-emerald-500" />
              </div>
              <p className="text-xl font-semibold tracking-tight text-fg">{profile.name}</p>
              <p className="mt-1 text-sm text-fg-muted">{profile.title}</p>
              <span className="mt-5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">
                Backend · APIs · Integrations
              </span>
            </div>
          </div>

          <div className="space-y-5 text-lede text-fg-muted md:col-span-4" data-reveal>
            <p>
              I'm a PHP developer based in Ahmedabad. Since starting as a backend intern in January
              2024, most of my work has lived behind the interface:{" "}
              <span className="text-fg">Laravel applications, WordPress backends</span> and the
              integrations that move data between platforms.
            </p>
            <p>
              That has meant custom WordPress themes and plugins, ACF-driven content, WooCommerce
              customisation, <span className="text-fg">Shopify and Klaviyo integrations</span>,
              webhook-driven order flows, and REST APIs that feed{" "}
              <span className="text-fg">headless React and Next.js frontends</span>.
            </p>
            <p>
              I like work where the requirements are specific and the data has to be right. I've
              learned most by working alongside senior developers on database design, debugging
              existing WordPress codebases, and shipping features into projects other people
              maintain.
            </p>
          </div>

          <dl
            className="divide-y divide-line self-start overflow-hidden rounded-2xl border border-line bg-white shadow-panel md:col-span-4"
            data-reveal
            style={{ "--reveal-delay": 120 } as React.CSSProperties}
          >
            {facts.map((fact) => (
              <div key={fact.term} className="grid grid-cols-[8.5rem_1fr] gap-4 px-5 py-4 text-sm">
                <dt className="font-mono text-xs leading-5 text-fg-subtle">{fact.term}</dt>
                <dd className="text-fg">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
