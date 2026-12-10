/**
 * Browser smoke test for the built or running site.
 *
 *   npm run build && npm run preview          # in one terminal (serves http://localhost:4173)
 *   npm run test:smoke                        # in another
 *
 * Options (environment variables):
 *   BASE_URL=http://localhost:8080   test a different server (e.g. `npm run dev`)
 *   CHECK_EXTERNAL=1                 also request every external link
 *   CHROME_PATH=/path/to/chrome      use an installed Chrome instead of Playwright's Chromium
 *
 * Needs a browser for Playwright: `npx playwright install chromium`, or CHROME_PATH.
 */
import { chromium } from "playwright";
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";

const require = createRequire(import.meta.url);
const BASE = (process.env.BASE_URL || "http://localhost:4173").replace(/\/$/, "");
const WIDTHS = [360, 390, 430, 768, 1024, 1280, 1440, 1920];
const axeSource = await readFile(require.resolve("axe-core/axe.min.js"), "utf8");
const { caseStudies } = await import("../src/content/projects.ts");
const { profile } = await import("../src/content/profile.ts");

const results = [];
const record = (name, ok, detail = "") => {
  results.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
};

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
);

async function newPage(width = 1440, options = {}) {
  const context = await browser.newContext({
    viewport: { width, height: width < 700 ? 844 : 900 },
    ...options,
  });
  const page = await context.newPage();
  page.errors = [];
  page.on("pageerror", (error) => page.errors.push(String(error)));
  page.on("console", (msg) => msg.type() === "error" && page.errors.push(msg.text()));
  return page;
}

const routes = ["/", ...caseStudies.map((p) => `/projects/${p.slug}/`)];

// 1. Every route renders, has one h1, metadata and no console errors.
{
  const page = await newPage();
  for (const route of routes) {
    const response = await page.goto(BASE + route, { waitUntil: "networkidle" });
    const info = await page.evaluate(() => ({
      h1: document.querySelectorAll("h1").length,
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content ?? "",
      canonical: document.querySelector('link[rel="canonical"]')?.href ?? "",
      ogImage: document.querySelector('meta[property="og:image"]')?.content ?? "",
      jsonLd: [...document.querySelectorAll('script[type="application/ld+json"]')].every((s) => {
        try {
          JSON.parse(s.textContent);
          return true;
        } catch {
          return false;
        }
      }),
      imagesWithoutAlt: [...document.images].filter((img) => !img.hasAttribute("alt")).length,
    }));
    const ok =
      response?.status() === 200 &&
      info.h1 === 1 &&
      info.title &&
      info.description.length > 50 &&
      info.canonical.endsWith(route === "/" ? "/" : route) &&
      info.ogImage &&
      info.jsonLd &&
      info.imagesWithoutAlt === 0 &&
      page.errors.length === 0;
    record(
      `route ${route}`,
      ok,
      ok
        ? info.title
        : JSON.stringify({ status: response?.status(), ...info, errors: page.errors }),
    );
    page.errors.length = 0;
  }
  const missing = await page.goto(`${BASE}/projects/does-not-exist/`, { waitUntil: "networkidle" });
  const notFoundText = await page.locator("h1").first().textContent();
  record(
    "unknown case study shows branded 404",
    /doesn't resolve/.test(notFoundText ?? ""),
    `status ${missing?.status()}`,
  );
  await page.context().close();
}

// 2. No horizontal overflow at any width, on the homepage and a case study.
for (const width of WIDTHS) {
  const page = await newPage(width);
  for (const route of ["/", "/projects/docu-seal/"]) {
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    record(`no horizontal overflow ${route} @${width}px`, overflow <= 0, `${overflow}px`);
  }
  await page.context().close();
}

// 3. Desktop navigation scrolls to each section and marks it active.
{
  const page = await newPage(1440);
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const ids = await page.$$eval('nav[aria-label="Primary"] a', (links) =>
    links.map((a) => new URL(a.href).hash.slice(1)),
  );
  for (const id of ids) {
    await page.click(`nav[aria-label="Primary"] a[href$="#${id}"]`);
    await page.waitForTimeout(1200);
    const state = await page.evaluate((sectionId) => {
      const rect = document.getElementById(sectionId).getBoundingClientRect();
      const current = document.querySelector('nav[aria-label="Primary"] [aria-current="location"]');
      return { top: Math.round(rect.top), current: current?.getAttribute("href") ?? null };
    }, id);
    record(
      `nav link #${id} scrolls and highlights`,
      state.top < 200 && state.top > -50 && (state.current?.endsWith(`#${id}`) ?? false),
      JSON.stringify(state),
    );
  }
  await page.context().close();
}

// 4. Mobile menu: opens, closes with Escape, navigates and closes on link click.
{
  const page = await newPage(390);
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open menu" }).click();
  const opened = await page.locator("dialog[open]").isVisible();
  await page.keyboard.press("Escape");
  const closedByEscape = (await page.locator("dialog[open]").count()) === 0;
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .locator("dialog[open]")
    .getByRole("link", { name: /Projects/ })
    .click();
  await page.waitForTimeout(1200);
  const after = await page.evaluate(() => ({
    open: !!document.querySelector("dialog[open]"),
    top: Math.round(document.getElementById("projects").getBoundingClientRect().top),
  }));
  record(
    "mobile menu open / Escape / navigate",
    opened && closedByEscape && !after.open && Math.abs(after.top) < 200,
    JSON.stringify({ opened, closedByEscape, ...after }),
  );
  await page.context().close();
}

// 5. Filters update the visible items.
{
  const page = await newPage(1280);
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const techGroup = page.getByRole("group", { name: "Filter technologies by category" });
  const techAll = await page.locator("#technologies h4").count();
  await techGroup.getByRole("button", { name: /^Integrations/ }).click();
  const techFiltered = await page.locator("#technologies h4").count();
  const pressed = await techGroup
    .getByRole("button", { name: /^Integrations/ })
    .getAttribute("aria-pressed");
  record(
    "technology filter",
    techFiltered > 0 && techFiltered < techAll && pressed === "true",
    `${techAll} -> ${techFiltered}`,
  );

  const projectGroup = page.getByRole("group", { name: "Filter projects by category" });
  const projectAll = await page.locator("#projects ul[aria-labelledby] > li").count();
  await projectGroup.getByRole("button", { name: /^Laravel/ }).click();
  const projectFiltered = await page.locator("#projects ul[aria-labelledby] > li").count();
  record(
    "project filter",
    projectFiltered > 0 && projectFiltered < projectAll,
    `${projectAll} -> ${projectFiltered}`,
  );
  await page.context().close();
}

// 6. Contact: validation, mailto composition and copy-to-clipboard.
{
  const page = await newPage(1280, { permissions: ["clipboard-read", "clipboard-write"] });
  await page.goto(BASE + "/#contact", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open in email app" }).click();
  const errors = await page.locator('#contact [aria-invalid="true"]').count();
  record("contact form blocks empty submit", errors === 2, `${errors} invalid fields`);

  await page.getByLabel("Your name").fill("Test Recruiter");
  await page.getByLabel("Message").fill("Hello Parth");
  const [request] = await Promise.all([
    page
      .waitForEvent("request", { predicate: (r) => r.url().startsWith("mailto:"), timeout: 3000 })
      .catch(() => null),
    page.getByRole("button", { name: "Open in email app" }).click(),
  ]);
  const status = await page.locator("#contact [role=status]").last().textContent();
  record(
    "contact form opens mailto with message",
    /email app should now be open/.test(status ?? ""),
    request ? decodeURIComponent(request.url()).slice(0, 90) : "status message shown",
  );

  await page.getByRole("button", { name: /Copy address/ }).click();
  const clipboard = await page.evaluate(() => navigator.clipboard.readText()).catch(() => "");
  record("copy email button", clipboard === profile.email, clipboard);
  await page.context().close();
}

// 7. Keyboard: the first Tab stop is the skip link and it moves focus to <main>.
{
  const page = await newPage(1280);
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  const first = await page.evaluate(() => document.activeElement?.textContent?.trim());
  await page.keyboard.press("Enter");
  const focused = await page.evaluate(() => document.activeElement?.id);
  record("skip link", first === "Skip to content" && focused === "main", `${first} -> #${focused}`);
  await page.context().close();
}

// 8. Reduced motion: scroll-reveal content is visible without scrolling.
{
  const page = await newPage(1280, { reducedMotion: "reduce" });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const hidden = await page.$$eval(
    "[data-reveal]",
    (els) => els.filter((el) => getComputedStyle(el).opacity !== "1").length,
  );
  record("reduced motion shows all content", hidden === 0, `${hidden} hidden`);
  await page.context().close();
}

// 9. Accessibility scan (axe-core, WCAG 2.2 A/AA rules) on the homepage and a case study.
for (const width of [390, 1440]) {
  for (const route of ["/", "/projects/php-news-app/"]) {
    const page = await newPage(width, { reducedMotion: "reduce" });
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    await page.addScriptTag({ content: axeSource });
    const violations = await page.evaluate(async () => {
      const result = await window.axe.run(document, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
      });
      return result.violations.map((v) => `${v.id} (${v.nodes.length})`);
    });
    record(
      `axe ${route} @${width}px`,
      violations.length === 0,
      violations.join(", ") || "0 violations",
    );
    await page.context().close();
  }
}

// 10. Links: every internal link resolves; external links optionally.
{
  const page = await newPage(1280);
  const hrefs = new Set();
  for (const route of routes) {
    await page.goto(BASE + route, { waitUntil: "domcontentloaded" });
    for (const href of await page.$$eval("a[href]", (as) => as.map((a) => a.href))) hrefs.add(href);
  }
  const internal = [...hrefs].filter((h) => h.startsWith(BASE)).map((h) => h.split("#")[0]);
  const external = [...hrefs].filter((h) => /^https?:/.test(h) && !h.startsWith(BASE));
  const broken = [];
  for (const href of new Set(internal)) {
    const res = await page.request.get(href);
    if (res.status() !== 200) broken.push(`${href} ${res.status()}`);
  }
  for (const asset of [
    "/favicon.svg",
    "/favicon.ico",
    "/apple-touch-icon.png",
    "/og-image.png",
    "/site.webmanifest",
    "/robots.txt",
    "/sitemap.xml",
  ]) {
    const res = await page.request.get(BASE + asset);
    if (res.status() !== 200) broken.push(`${asset} ${res.status()}`);
  }
  record(
    "internal links and public assets",
    broken.length === 0,
    broken.join(", ") || `${new Set(internal).size} pages + 7 assets`,
  );
  if (process.env.CHECK_EXTERNAL) {
    const bad = [];
    for (const href of external) {
      const res = await page.request
        .get(href, { maxRedirects: 5, timeout: 20000 })
        .catch(() => null);
      if (!res || res.status() >= 400) bad.push(`${href} ${res?.status() ?? "error"}`);
    }
    record("external links", bad.length === 0, bad.join(", ") || `${external.length} links`);
  }
  await page.context().close();
}

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
