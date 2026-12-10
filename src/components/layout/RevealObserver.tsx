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
    let observer: IntersectionObserver | null = null;

    // Helper to initialize the observer and observe current elements
    const initObserver = () => {
      if (!("IntersectionObserver" in window)) {
        document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
          el.classList.add("is-revealed");
        });
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              observer?.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );

      const observeElements = () => {
        document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)").forEach((el) => {
          observer?.observe(el);
        });
      };

      // Observe currently existing elements
      observeElements();

      // Use MutationObserver to catch elements added dynamically or after route transitions
      const mutationObserver = new MutationObserver(() => {
        observeElements();
      });

      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });

      // Cleanup for the mutation observer when the effect tears down
      return () => mutationObserver.disconnect();
    };

    // Small timeout ensures the new route components are fully painted before we query them
    const timeoutId = setTimeout(() => {
      const cleanupMutation = initObserver();
      
      // Store cleanup function on the timeout/observer scope
      (window as any).__revealCleanup = () => {
        observer?.disconnect();
        cleanupMutation?.();
      };
    }, 50);

    return () => {
      clearTimeout(timeoutId);
      if ((window as any).__revealCleanup) {
        (window as any).__revealCleanup();
        delete (window as any).__revealCleanup;
      } else {
        observer?.disconnect();
      }
    };
  }, [pathname]);

  return null;
}