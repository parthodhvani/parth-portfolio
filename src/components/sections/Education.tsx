import { Award, GraduationCap, Users } from "lucide-react";
import { certifications, education, leadership } from "@/content/education";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="section-pad border-t border-line"
    >
      <div className="page-container">
        <SectionHeader
          index="07"
          label="Education"
          id="education-title"
          title="Education, leadership and learning."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <article
            aria-labelledby="degree-title"
            className="rounded-xl border border-line bg-surface/60 p-6 sm:p-8 lg:col-span-7"
            data-reveal
          >
            <div className="flex items-start justify-between gap-4">
              <GraduationCap aria-hidden="true" strokeWidth={1.5} className="size-6 text-accent" />
              <p className="font-mono text-sm text-fg-muted">
                {education.start} – {education.end}
              </p>
            </div>
            <h3 id="degree-title" className="mt-8 text-h3">
              {education.degree}
            </h3>
            <p className="mt-2 text-fg-muted">
              {education.institution}
              {education.university && (
                <span className="text-fg-subtle"> · {education.university}</span>
              )}
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6 text-sm">
              <div>
                <dt className="font-mono text-xs text-fg-subtle">Result</dt>
                <dd className="mt-1 text-fg">{education.grade}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-fg-subtle">Location</dt>
                <dd className="mt-1 text-fg">{education.location}</dd>
              </div>
            </dl>
          </article>

          <article
            id="leadership"
            aria-labelledby="leadership-title"
            className="rounded-xl border border-line bg-surface/60 p-6 sm:p-8 lg:col-span-5"
            data-reveal
            style={{ "--reveal-delay": 100 } as React.CSSProperties}
          >
            <div className="flex items-start justify-between gap-4">
              <Users aria-hidden="true" strokeWidth={1.5} className="size-6 text-violet" />
              <p className="font-mono text-sm text-fg-muted">
                {leadership.start} – {leadership.end}
              </p>
            </div>
            <p className="eyebrow mt-8">Leadership</p>
            <h3 id="leadership-title" className="mt-2 text-h3">
              {leadership.role}
            </h3>
            <p className="mt-2 text-fg-muted">{leadership.organisation}</p>
            <ul className="mt-6 space-y-2.5 text-sm text-fg-muted">
              {leadership.highlights.map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-violet/70" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div id="certifications" className="mt-16" data-reveal>
          <h3 className="flex items-center gap-3 text-lg font-medium tracking-tight">
            <Award aria-hidden="true" strokeWidth={1.5} className="size-5 text-fg-subtle" />
            Certifications and activities
          </h3>
          <ul className="mt-6 grid border-t border-l border-line md:grid-cols-3">
            {certifications.map((item) => (
              <li key={item.title} className="border-r border-b border-line p-5">
                <p className="font-medium tracking-tight">{item.title}</p>
                <p className="mt-1 text-sm text-fg-muted">
                  {item.issuer}
                  {item.year && ` · ${item.year}`}
                </p>
                <p className="mt-3 font-mono text-[0.72rem] text-fg-subtle">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
