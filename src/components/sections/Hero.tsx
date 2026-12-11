import { ArrowDown, ArrowRight, FileText } from "lucide-react";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { socialLinks } from "@/content/social-links";
import type { IconName } from "@/content/types";
import { SectionLink } from "@/components/layout/SectionLink";
import { TechIcon } from "@/components/ui/TechIcon";
import { buttonArrow, buttonClasses } from "@/components/ui/button-styles";
import { RequestFlowPanel } from "./hero/RequestFlowPanel";

const HIGHLIGHTS: { label: string; icon: IconName }[] = [
  { label: "PHP", icon: "php" },
  { label: "Laravel", icon: "laravel" },
  { label: "WordPress", icon: "wordpress" },
  { label: "WooCommerce", icon: "cart" },
  { label: "Shopify", icon: "shopify" },
  { label: "REST APIs", icon: "api" },
  { label: "MySQL", icon: "database" },
  { label: "Next.js", icon: "nextjs" },
];

const [headlineLead, headlineTail] = splitHeadline(profile.headline);

/** Render the last clause of the headline in a quieter tone. */
function splitHeadline(text: string) {
  const index = text.lastIndexOf(" and ");
  return index > 0 ? [text.slice(0, index), text.slice(index)] : [text, ""];
}

export function Hero() {
  const current = experience.find((item) => item.end === null);
  const github = socialLinks.github;

  return (
    <section
      aria-labelledby="hero-title"
      className="hero-stage relative isolate overflow-hidden pt-[calc(var(--header-height)+3rem)] pb-20 sm:pt-[calc(var(--header-height)+4.5rem)] lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="hairline-grid absolute inset-0 -z-10 [mask-image:radial-gradient(80%_70%_at_30%_20%,#000_30%,transparent_75%)]"
      />
      <div className="hero-orbit-scene" aria-hidden="true">
        <span className="hero-orbit hero-orbit-a" />
        <span className="hero-orbit hero-orbit-b" />
        <span className="hero-orbit-core" />
        <span className="hero-orbit-spark hero-orbit-spark-a" />
        <span className="hero-orbit-spark hero-orbit-spark-b" />
      </div>
      <div
        aria-hidden="true"
        className="ambient-float absolute -top-40 left-[-10%] -z-10 h-[34rem] w-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.14),transparent)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="ambient-float-slow absolute top-40 right-[-15%] -z-10 h-[30rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(124_58_237/0.12),transparent)] blur-2xl"
      />

      <div className="page-container grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          {current && (
            <p className="eyebrow flex animate-rise items-center gap-2.5 normal-case tracking-normal text-fg-muted">
              <span aria-hidden="true" className="pulse-dot size-2 rounded-full bg-accent" />
              <span>
                Currently {current.role} at <span className="text-fg">{current.company}</span>
              </span>
            </p>
          )}

          <h1 id="hero-title" className="mt-7">
            <span
              className="block animate-rise text-base font-medium tracking-tight text-fg-muted sm:text-lg"
              style={{ animationDelay: "60ms" }}
            >
              {profile.name} <span className="text-fg-subtle">—</span> {profile.title}
            </span>
            <span
              className="mt-4 block max-w-[17ch] animate-lift text-display font-semibold sm:max-w-[19ch]"
              style={{ animationDelay: "120ms" }}
            >
              {headlineLead}
              <span className="text-fg-subtle">{headlineTail}</span>
            </span>
          </h1>

          <p
            className="mt-7 max-w-[38rem] animate-rise text-lede text-fg-muted"
            style={{ animationDelay: "200ms" }}
          >
            {profile.intro}
          </p>

          <div
            className="mt-9 flex animate-rise flex-wrap items-center gap-3"
            style={{ animationDelay: "260ms" }}
          >
            <SectionLink id="projects" className={buttonClasses("primary")}>
              View projects <ArrowDown aria-hidden="true" className="size-4" />
            </SectionLink>
            <SectionLink id="contact" className={buttonClasses("secondary")}>
              Contact me <ArrowRight aria-hidden="true" className={`size-4 ${buttonArrow}`} />
            </SectionLink>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} className={buttonClasses("ghost", "px-3")} download>
                <FileText aria-hidden="true" className="size-4" />
                Resume (PDF)
              </a>
            )}
            {github.enabled && (
              <a
                href={github.href}
                target="_blank"
                rel="noreferrer"
                className={buttonClasses("ghost", "px-3")}
              >
                <TechIcon name="github" className="size-[1.1rem]" />
                GitHub
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>

          <div className="mt-12 animate-rise" style={{ animationDelay: "320ms" }}>
            <p className="eyebrow">Core stack</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
              {HIGHLIGHTS.map((item) => (
                <li key={item.label} className="flex items-center gap-2 text-sm text-fg-muted">
                  <TechIcon name={item.icon} className="size-4 text-fg-subtle" />
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="animate-rise lg:col-span-5" style={{ animationDelay: "240ms" }}>
          <RequestFlowPanel />
        </div>
      </div>
    </section>
  );
}
