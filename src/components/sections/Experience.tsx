import { experience } from "@/content/experience";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TagList } from "@/components/ui/Tag";
import { formatDuration, formatMonthYear } from "@/lib/dates";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="section-pad border-t border-line"
    >
      <div className="page-container">
        <SectionHeader
          index="03"
          label="Experience"
          id="experience-title"
          title="Four roles, one direction: deeper into the backend."
          lede="From a backend internship in January 2024 to WordPress backend development today."
        />

        <ol className="mt-14">
          {experience.map((item, index) => {
            const current = item.end === null;
            const duration = formatDuration(item.start, item.end);
            const isLast = index === experience.length - 1;
            return (
              <li
                key={`${item.company}-${item.start}`}
                className="grid gap-x-8 md:grid-cols-12"
                data-reveal
                style={{ "--reveal-delay": index * 70 } as React.CSSProperties}
              >
                <div className="pb-3 md:col-span-3 md:pt-1 md:pb-0">
                  <p className="font-mono text-[0.8rem] text-fg">
                    <time dateTime={item.start}>{formatMonthYear(item.start)}</time>
                    {" – "}
                    {item.end ? (
                      <time dateTime={item.end}>{formatMonthYear(item.end)}</time>
                    ) : (
                      "Present"
                    )}
                  </p>
                  {duration && (
                    <p className="mt-1 font-mono text-[0.72rem] text-fg-subtle">{duration}</p>
                  )}
                </div>

                <div
                  className={cn(
                    "relative border-l pl-7 md:col-span-9 md:pl-10",
                    current ? "border-accent/40" : "border-line-strong",
                    isLast ? "pb-0" : "pb-12",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-2 -left-[5px] size-[9px] rounded-full border",
                      current ? "pulse-dot border-accent bg-accent" : "border-fg-subtle bg-bg",
                    )}
                  />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="text-h3">{item.role}</h3>
                    {current && (
                      <span className="rounded-full border border-accent/40 bg-accent-soft px-2.5 py-0.5 font-mono text-[0.68rem] text-accent">
                        Current role
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-fg-muted">
                    {item.company}
                    {item.location && <span className="text-fg-subtle"> · {item.location}</span>}
                    {item.employmentType && (
                      <span className="text-fg-subtle"> · {item.employmentType}</span>
                    )}
                  </p>
                  {item.highlights.length > 0 && (
                    <ul className="mt-5 max-w-2xl space-y-2.5 text-[0.95rem] text-fg-muted">
                      {item.highlights.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-[0.7em] h-px w-3 shrink-0 bg-fg-subtle"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {item.stack.length > 0 && <TagList items={item.stack} className="mt-5" />}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
