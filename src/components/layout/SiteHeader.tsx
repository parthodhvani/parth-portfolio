import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useRef } from "react";
import { sectionNav } from "@/content/navigation";
import { profile } from "@/content/profile";
import { socialLinks } from "@/content/social-links";
import { TechIcon } from "@/components/ui/TechIcon";
import { buttonClasses } from "@/components/ui/button-styles";
import { useActiveSection, useScrolledPast } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { scrollToSection } from "@/lib/scroll";
import { SectionLink } from "./SectionLink";

const sectionIds = sectionNav.map((item) => item.id);

/** The "PO" mark, identical to public/favicon.svg. */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className={cn("size-8 shrink-0", className)}
    >
      <rect
        x="0.75"
        y="0.75"
        width="30.5"
        height="30.5"
        rx="7.5"
        fill="#ffffff"
        stroke="#dbe4f2"
        strokeWidth="1.5"
      />
      <g
        fill="none"
        stroke="#17233b"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6.25 23.25V8.75h3.9a4 4 0 0 1 0 8H6.25" />
        <ellipse cx="20.6" cy="16" rx="4.6" ry="7.25" />
      </g>
      <rect x="25.25" y="25.25" width="3" height="3" rx="0.8" fill="#2563eb" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const isHome = pathname === "/";
  const active = useActiveSection(sectionIds, isHome);
  const scrolled = useScrolledPast(8);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const currentFor = (id: string) => {
    if (isHome) return active === id;
    return id === "projects" && pathname.startsWith("/projects/");
  };

  const openMenu = () => dialogRef.current?.showModal();
  const closeMenu = () => dialogRef.current?.close();

  const github = socialLinks.github;

  return (
    <>
      <header
        className={cn(
          "animated-header fixed inset-x-0 top-0 z-[var(--z-header)] h-[var(--header-height)] border-b transition-all duration-500",
          scrolled
            ? "border-white/70 bg-white/85 shadow-[0_8px_35px_-22px_rgba(30,55,100,.28)] backdrop-blur-2xl"
            : "border-transparent bg-bg/70 backdrop-blur-lg",
        )}
      >
        <div aria-hidden="true" className="header-aura header-aura-one" />
        <div aria-hidden="true" className="header-aura header-aura-two" />
        <div className="header-shimmer" aria-hidden="true" />
        <div className="page-container header-inner flex h-full items-center justify-between gap-6">
          <Link
            to="/"
            activeOptions={{ exact: true }}
            className="header-brand group flex items-center gap-3 rounded-full py-1.5 pr-4 transition-all hover:bg-white/70"
            onClick={(event) => {
              if (isHome && scrollToSection("top")) event.preventDefault();
            }}
          >
            <Monogram />
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-tight">{profile.name}</span>
              <span className="hidden font-mono text-[0.68rem] text-fg-subtle sm:block">
                {profile.title}
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="header-nav flex items-center gap-1">
              {sectionNav.map((item) => {
                const current = currentFor(item.id);
                return (
                  <li key={item.id}>
                    <SectionLink
                      id={item.id}
                      aria-current={current ? "location" : undefined}
                      className={cn(
                        "nav-glow header-nav-link relative block rounded-full px-3.5 py-2 text-[0.82rem] font-medium transition-all duration-300",
                        current ? "text-fg" : "text-fg-muted hover:text-fg",
                      )}
                    >
                      <span className="nav-label">{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-3 -bottom-px h-px origin-left bg-accent transition-transform duration-300 ease-out",
                          current ? "scale-x-100" : "scale-x-0",
                        )}
                      />
                    </SectionLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            {github.enabled && (
              <a
                href={github.href}
                target="_blank"
                rel="noreferrer"
                className="hidden size-10 place-items-center rounded-full text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg sm:grid"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <TechIcon name="github" className="size-[1.15rem]" />
              </a>
            )}
            <a href={`mailto:${profile.email}`} className="header-cta hidden rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition-all hover:-translate-y-0.5 hover:shadow-xl sm:inline-flex">
              Let's talk <ArrowUpRight className="ml-1 size-4" />
            </a>
            <button
              type="button"
              onClick={openMenu}
              className="grid size-11 place-items-center rounded-full border border-line-strong bg-white text-fg shadow-sm transition-all hover:border-blue-200 hover:bg-blue-50 lg:hidden"
              aria-label="Open menu"
              aria-haspopup="dialog"
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-[#f6f8fc] p-0 text-fg backdrop:bg-slate-900/30 backdrop:backdrop-blur-sm open:animate-fade lg:hidden"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className="page-container flex h-full flex-col">
          <div className="flex h-[var(--header-height)] items-center justify-between">
            <span className="flex items-center gap-3">
              <Monogram />
              <span className="text-sm font-semibold tracking-tight">{profile.name}</span>
            </span>
            <button
              type="button"
              onClick={closeMenu}
              className="grid size-11 place-items-center rounded-full border border-line-strong"
              aria-label="Close menu"
              autoFocus
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-6 flex-1 overflow-y-auto">
            <ul className="divide-y divide-line border-y border-line">
              {sectionNav.map((item, index) => (
                <li key={item.id}>
                  <SectionLink
                    id={item.id}
                    onNavigate={closeMenu}
                    aria-current={currentFor(item.id) ? "location" : undefined}
                    className="flex items-baseline gap-4 py-4 text-2xl font-medium tracking-tight aria-[current=location]:text-accent"
                  >
                    <span className="font-mono text-xs text-fg-subtle">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-wrap gap-3 py-8">
            <a href={`mailto:${profile.email}`} className={buttonClasses("primary")}>
              Email me
            </a>
            {github.enabled && (
              <a
                href={github.href}
                target="_blank"
                rel="noreferrer"
                className={buttonClasses("secondary")}
              >
                GitHub <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
