import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
  useRouter,
  useLocation,
} from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import geistLatin from "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { RevealObserver } from "@/components/layout/RevealObserver";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { buttonClasses } from "@/components/ui/button-styles";
import { profile } from "@/content/profile";
import { DEFAULT_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: SITE_NAME },
      { name: "description", content: DEFAULT_DESCRIPTION },
      { name: "author", content: profile.name },
      { name: "theme-color", content: "#f6f8fc" },
      { name: "color-scheme", content: "light" },
    ],
    links: [
      {
        rel: "preload",
        href: geistLatin,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
    scripts: [{ children: "document.documentElement.classList.add('js')" }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[var(--z-skip)] -translate-y-20 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-ink transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <div id="top" tabIndex={-1} className="outline-none" />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
      <RevealObserver />
    </>
  );
}

function RootComponent() {
  const pathname = useLocation({ select: (location) => location.pathname });

  return (
    <SiteLayout>
      <div key={pathname} className="route-transition">
        <Outlet />
      </div>
    </SiteLayout>
  );
}

export function NotFound() {
  return (
    <section className="page-container flex min-h-[80svh] flex-col justify-center pt-[var(--header-height)]">
      <p className="font-mono text-sm text-accent">HTTP 404</p>
      <h1 className="mt-4 max-w-2xl text-h1">This route doesn't resolve to anything.</h1>
      <p className="mt-5 max-w-xl text-lede text-fg-muted">
        The page may have moved, or the link had a typo. The homepage has everything: projects,
        experience and contact details.
      </p>
      <pre
        aria-hidden="true"
        className="mt-8 w-fit max-w-full overflow-hidden rounded-lg border border-line bg-surface px-4 py-3 font-mono text-xs text-fg-subtle"
      >
        <span className="text-violet">return</span> response()-&gt;json([
        <span className="text-accent">'message'</span> =&gt;{" "}
        <span className="text-accent">'Not Found'</span>], <span className="text-amber">404</span>);
      </pre>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/" activeOptions={{ exact: true }} className={buttonClasses("primary")}>
          <ArrowLeft aria-hidden="true" className="size-4" /> Back to the homepage
        </Link>
        <Link
          to="/"
          hash="projects"
          activeOptions={{ exact: true, includeHash: true }}
          className={buttonClasses("secondary")}
        >
          See projects
        </Link>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    console.error(error);
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <section className="page-container flex min-h-[80svh] flex-col justify-center pt-[var(--header-height)]">
      <p className="font-mono text-sm text-amber">Something went wrong</p>
      <h1 className="mt-4 max-w-2xl text-h1">This page didn't load.</h1>
      <p className="mt-5 max-w-xl text-lede text-fg-muted">
        Try again, or head back to the homepage.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className={buttonClasses("primary")}
        >
          Try again
        </button>
        <a href="/" className={buttonClasses("secondary")}>
          Go home
        </a>
      </div>
    </section>
  );
}
