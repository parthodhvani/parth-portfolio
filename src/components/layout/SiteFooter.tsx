import { ArrowUp, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { sectionNav } from "@/content/navigation";
import { profile } from "@/content/profile";
import { enabledSocialLinks } from "@/content/social-links";
import { Monogram } from "./SiteHeader";
import { SectionLink } from "./SectionLink";

export function SiteFooter() {
  return (
    <footer className="site-footer relative isolate overflow-hidden border-t border-line bg-[#101b32] text-white">
      <div aria-hidden="true" className="site-footer__glow site-footer__glow--one absolute -right-28 -top-40 -z-10 size-[28rem] rounded-full bg-blue-500/20 blur-[100px]" />
      <div aria-hidden="true" className="site-footer__glow site-footer__glow--two absolute -bottom-48 left-1/4 -z-10 size-[25rem] rounded-full bg-violet-500/15 blur-[100px]" />
      <div aria-hidden="true" className="site-footer__grid absolute inset-0 -z-10 opacity-30" />

      <div className="page-container py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="site-footer__intro lg:col-span-5">
            <div className="flex items-center gap-3">
              <Monogram />
              <div className="leading-tight">
                <p className="text-base font-semibold tracking-tight">{profile.name}</p>
                <p className="mt-1 font-mono text-[0.68rem] text-slate-400">{profile.title}</p>
              </div>
            </div>
            <p className="mt-8 font-mono text-[0.68rem] font-semibold uppercase tracking-[.2em] text-blue-200">Have a project or opportunity?</p>
            <h2 className="footer-headline mt-4 max-w-xl text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[3.35rem]">
              Let’s build something <span className="footer-headline__accent text-blue-300">extraordinary.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              I enjoy working with thoughtful teams on reliable websites, backend systems and digital products. Based in {profile.location}.
            </p>
            <a href={`mailto:${profile.email}`} className="footer-cta mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg transition-all hover:-translate-y-1 hover:bg-blue-50">
              <Mail className="size-4" /> Start a conversation <ArrowUpRight className="size-4" />
            </a>
          </div>

          <nav aria-label="Footer" className="site-footer__column lg:col-span-4">
            <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[.18em] text-blue-200">Explore</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {sectionNav.map((item) => (
                <li key={item.id}>
                  <SectionLink id={item.id} className="inline-flex text-slate-300 transition-all hover:translate-x-1 hover:text-white">
                    {item.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__column lg:col-span-3">
            <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[.18em] text-blue-200">Find me online</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a href={`mailto:${profile.email}`} className="footer-link break-all text-slate-300 transition-colors hover:text-white">{profile.email}</a></li>
              {enabledSocialLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer" className="footer-link inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white">
                    {link.label} <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2 text-slate-400"><MapPin className="size-4" /> {profile.location}</li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom mt-14 flex flex-col-reverse items-start justify-between gap-5 border-t border-white/15 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> {profile.name}. Built with care.</p>
          <button type="button" onClick={() => {
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
            document.getElementById("top")?.focus({ preventScroll: true });
          }} className="footer-top-link inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-slate-200 transition-all hover:border-blue-300/60 hover:bg-white/10 hover:text-white">
            Back to top <ArrowUp className="size-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
