import { ArrowUp, ArrowUpRight } from "lucide-react";
import { sectionNav } from "@/content/navigation";
import { profile } from "@/content/profile";
import { enabledSocialLinks } from "@/content/social-links";
import { Monogram } from "./SiteHeader";
import { SectionLink } from "./SectionLink";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="page-container grid gap-12 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <Monogram />
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-tight">{profile.name}</p>
              <p className="font-mono text-[0.72rem] text-fg-subtle">{profile.title}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm text-fg-muted">
            PHP, Laravel and WordPress backends, e-commerce integrations and REST APIs. Based in{" "}
            {profile.location}.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-4">
          <p className="eyebrow">Sections</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {sectionNav.map((item) => (
              <li key={item.id}>
                <SectionLink
                  id={item.id}
                  className="link-underline text-fg-muted transition-colors hover:text-fg"
                >
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="eyebrow">Elsewhere</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="link-underline break-all text-fg-muted transition-colors hover:text-fg"
              >
                {profile.email}
              </a>
            </li>
            {enabledSocialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline inline-flex items-center gap-1 text-fg-muted transition-colors hover:text-fg"
                >
                  {link.label}
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="page-container flex flex-col-reverse items-start justify-between gap-4 border-t border-line py-6 text-xs text-fg-subtle sm:flex-row sm:items-center">
        <p>
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {profile.name}. All
          rights reserved.
        </p>
        <button
          type="button"
          onClick={() => {
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
            document.getElementById("top")?.focus({ preventScroll: true });
          }}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-md transition-colors hover:text-fg"
        >
          Back to top <ArrowUp aria-hidden="true" className="size-3.5" />
        </button>
      </div>
    </footer>
  );
}
