# Parth Odhavani — Portfolio

Personal portfolio of **Parth Odhavani, PHP Backend Developer** (Ahmedabad, India): Laravel applications, WordPress and WooCommerce backends, Shopify integrations and REST APIs.

Built with **TanStack Start** (React 19, file-based routing, SSR with build-time prerendering), **Tailwind CSS v4** and **TypeScript**. Every page is prerendered to static HTML, so the site is fast, crawlable and works before JavaScript loads.

## Requirements

- Node.js **22.18 or newer** (the SEO script imports the TypeScript content files directly)
- npm 10+

## Getting started

```sh
npm install
npm run dev          # http://localhost:8080 (or the port Vite prints)
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Generates `sitemap.xml` and `robots.txt`, then builds and prerenders every page into `.output/` |
| `npm run preview` | Serves the production build locally (default http://localhost:4173) |
| `npm run typecheck` | TypeScript, no emit |
| `npm run lint` | ESLint + Prettier rules |
| `npm run check` | Typecheck, lint and build in one go |
| `npm run test:smoke` | Browser smoke test against a running server (see below) |
| `npm run assets` | Regenerates `favicon.ico`, `apple-touch-icon.png`, `icon-512.png` and `og-image.png` from `public/favicon.svg` |
| `npm run format` | Prettier on the whole project |

### Smoke test

The smoke test uses Playwright and axe-core. It checks every route (status, single `h1`, meta description, canonical, Open Graph image, valid JSON-LD, image alt text), horizontal overflow at 360/390/430/768/1024/1280/1440/1920px, navigation and active section state, the mobile menu (open, Escape, navigate), both filters, contact form validation and email composition, the copy-email button, the skip link, reduced-motion visibility, an axe WCAG 2.2 AA scan, and every internal link and public asset.

```sh
npx playwright install chromium        # once, or set CHROME_PATH to an installed Chrome
npm run build && npm run preview       # terminal 1
npm run test:smoke                     # terminal 2
BASE_URL=http://localhost:8080 npm run test:smoke   # against the dev server instead
CHECK_EXTERNAL=1 npm run test:smoke                 # also request external links
```

## Editing content

All personal information lives in typed files under `src/content/`. Components never hardcode names, dates, links or project text. TypeScript checks every edit (`npm run typecheck`).

| File | Contents |
| --- | --- |
| `profile.ts` | Name, title, location, email, hero headline and intro, career start date, `resumeUrl`, and `DEFAULT_SITE_URL` |
| `social-links.ts` | GitHub and LinkedIn. A link only appears when `enabled: true` and `href` is set |
| `experience.ts` | Roles, newest first. Dates are ISO (`2024-08` or `2024-01-20`); `end: null` marks the current role |
| `technologies.ts` | Technologies, their category, icon, description and experience level (`professional`, `project`, `working`) |
| `projects.ts` | Every project: summary, categories, stack, highlights, contribution, architecture flow, API endpoints, screenshots, links. `featured: true` puts a project in the featured rows; `caseStudy: true` gives it a page at `/projects/<slug>` |
| `capabilities.ts` | Backend capability groups (each item links to evidence projects by slug) and the "How I work" steps |
| `education.ts` | Degree, leadership role and certifications. Set `university` to show the affiliating university |
| `navigation.ts` | Section order and labels for the header and footer |
| `types.ts` | Shared types for all of the above |

Common tasks:

- **Add a LinkedIn profile:** in `social-links.ts`, set `linkedin.href` to the profile URL and `enabled: true`. It appears in the contact section, footer and structured data.
- **Add a resume:** put the PDF in `public/` (for example `public/parth-odhavani-resume.pdf`) and set `resumeUrl: "/parth-odhavani-resume.pdf"` in `profile.ts`. Leave it `null` until a verified, current resume exists; no resume button is shown while it is `null`.
- **Add a project:** append an object to `projects` in `projects.ts`. Use a URL-safe `slug`. Only describe what can be verified. Screenshots go in `public/images/projects/` (WebP, about 1400px wide) and are listed in `images` with width, height, alt text and caption. Without screenshots, add a `flow` and the site draws a labelled diagram instead.
- **Change the domain:** set `VITE_SITE_URL` (see `.env.example`) or edit `DEFAULT_SITE_URL` in `profile.ts`. Canonical URLs, Open Graph tags, JSON-LD and the sitemap all follow it.

## Project structure

```
src/
  content/              Editable content and shared types
  components/
    layout/             Header (with mobile menu), footer, section links, scroll reveal
    sections/           Homepage sections: Hero, About, Technologies, Experience,
                        Projects, Capabilities, Process, Education, Contact
    projects/           Featured project rows, project index, visuals and diagrams
    ui/                 Small shared pieces: icons, tags, filter bar, section header, button styles
  lib/                  Site URL and metadata helpers, dates, hooks, scroll, brand icon paths
  routes/               __root.tsx (document, 404, error page), index.tsx, projects.$slug.tsx
  styles.css            Design tokens (@theme) and global styles
scripts/                SEO file generator, brand asset generator, smoke test
public/                 Favicons, Open Graph image, manifest, robots.txt, sitemap.xml, project screenshots
```

## Design system

Design tokens are defined once in `src/styles.css` under `@theme` and used through Tailwind utilities:

- **Colour:** `bg`, `surface`, `surface-2`, `surface-3`, `line`, `line-strong`, `fg`, `fg-muted`, `fg-subtle`, `accent` (teal), `violet` (secondary, used sparingly), `amber` (code only)
- **Type:** Geist Variable for text and Geist Mono Variable for code and labels, self-hosted via Fontsource. Fluid sizes `text-display`, `text-h1`, `text-h2`, `text-h3`, `text-lede`
- **Layout:** `.page-container` (76rem max), `.section-pad`, `--header-height`
- **Shape and depth:** `radius-sm…xl`, `shadow-panel`, `shadow-lift`
- **Motion:** `ease-out`, `duration-fast/base/slow`, `animate-rise`, `animate-fade`; scroll reveals use `data-reveal`. Everything is disabled under `prefers-reduced-motion`
- **Layers:** `--z-header`, `--z-menu`, `--z-skip`

## Deployment

`npm run build` writes the deployable output to `.output/`. The default target is Cloudflare Workers (from `@lovable.dev/vite-tanstack-config`): deploy with `npx nitro deploy --prebuilt`, or publish from Lovable. Because every route is prerendered, `.output/public/` is also a complete static site that any static host can serve (`index.html` plus `projects/<slug>/index.html`).

Before deploying to a new domain, set `VITE_SITE_URL` so canonical links, Open Graph URLs and the sitemap point at it.

## Contact form

There is no form backend. The form on the contact section validates input and then opens the visitor's email app with the message filled in (`mailto:`), and says so on screen. To accept submissions directly, connect a form service or a server function and update `ComposeEmailForm` in `src/components/sections/Contact.tsx`.

## Lovable

This project is connected to [Lovable](https://lovable.dev). See `AGENTS.md` for the rules that keep the Lovable sync working.
