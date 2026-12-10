import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/sections/About";
import { Capabilities } from "@/components/sections/Capabilities";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Technologies } from "@/components/sections/Technologies";
import { DEFAULT_DESCRIPTION, SITE_NAME, pageMeta, personJsonLd } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({ title: SITE_NAME, description: DEFAULT_DESCRIPTION, path: "/" }),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personJsonLd) }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Technologies />
      <Experience />
      <Projects />
      <Capabilities />
      <Process />
      <Education />
      <Contact />
    </>
  );
}
