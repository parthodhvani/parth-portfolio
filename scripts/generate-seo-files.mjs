/**
 * Writes public/sitemap.xml and public/robots.txt from the content files.
 * Runs automatically before `npm run build`. The origin comes from VITE_SITE_URL,
 * falling back to DEFAULT_SITE_URL in src/content/profile.ts.
 *
 * Requires Node 22.18+ (imports the TypeScript content files directly).
 */
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { caseStudies } = await import(path.join(root, "src/content/projects.ts"));
const { DEFAULT_SITE_URL } = await import(path.join(root, "src/content/profile.ts"));

const origin = (process.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, "");
const today = new Date().toISOString().slice(0, 10);

const urls = [
  { loc: `${origin}/`, priority: "1.0" },
  ...caseStudies.map((project) => ({
    loc: `${origin}/projects/${project.slug}/`,
    priority: "0.8",
  })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) =>
      `  <url>\n    <loc>${url.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${url.priority}</priority>\n  </url>`,
  )
  .join("\n")}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`;

await writeFile(path.join(root, "public/sitemap.xml"), sitemap);
await writeFile(path.join(root, "public/robots.txt"), robots);
console.log(`sitemap.xml (${urls.length} URLs) and robots.txt written for ${origin}`);
