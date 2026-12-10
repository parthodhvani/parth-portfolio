import { ArrowUpRight, BookOpen, PlayCircle } from "lucide-react";
import type { ProjectLink } from "@/content/types";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/utils";

const ICONS = {
  docs: <BookOpen aria-hidden="true" className="size-4" />,
  source: <TechIcon name="github" className="size-4" />,
  video: <PlayCircle aria-hidden="true" className="size-4" />,
  live: <ArrowUpRight aria-hidden="true" className="size-4" />,
};

export function ProjectLinks({ links, className }: { links?: ProjectLink[]; className?: string }) {
  if (!links?.length) return null;
  return (
    <ul className={cn("flex flex-wrap gap-x-5 gap-y-2", className)}>
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-9 items-center gap-2 text-sm text-fg-muted transition-colors hover:text-accent"
          >
            {ICONS[link.kind]}
            <span className="link-underline">{link.label}</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
