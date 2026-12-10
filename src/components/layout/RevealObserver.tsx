import { useLocation } from "@tanstack/react-router";
import { useEffect } from "react";

/**
 * Adds `is-revealed` to every `[data-reveal]` element as it enters the viewport.
 * Elements are only hidden by CSS once the `js` class is on <html>, so content
 * stays visible without JavaScript.
 */
export function RevealObserver() {
  const pathname = useLocation({ select: (location) => location.pathname });

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)"),
    );
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-revealed"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
