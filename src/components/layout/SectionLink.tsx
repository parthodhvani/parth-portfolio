import { Link, useLocation } from "@tanstack/react-router";
import type { MouseEvent, ReactNode } from "react";
import { scrollToSection } from "@/lib/scroll";

/**
 * Link to a homepage section. On the homepage it is a plain anchor that scrolls in
 * place (the router would otherwise mark every section link as the current page);
 * elsewhere it navigates home and the router scrolls to the hash.
 */
export function SectionLink({
  id,
  children,
  className,
  onNavigate,
  ...rest
}: {
  id: string;
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
  "aria-current"?: "location" | undefined;
}) {
  const pathname = useLocation({ select: (location) => location.pathname });

  if (pathname === "/") {
    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      onNavigate?.();
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      if (scrollToSection(id)) event.preventDefault();
    };
    return (
      <a href={`/#${id}`} className={className} onClick={handleClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link
      to="/"
      hash={id}
      activeOptions={{ exact: true, includeHash: true }}
      className={className}
      onClick={onNavigate}
      {...rest}
    >
      {children}
    </Link>
  );
}
