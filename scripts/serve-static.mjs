/**
 * Serves the prerendered site in .output/public exactly as a static host would:
 * `/path` resolves to `/path/index.html`, unknown URLs get 404.html with status 404,
 * and text assets are gzip-compressed.
 *
 * Usage: npm run build && npm run preview   (PORT=4173 by default)
 */
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createGzip } from "node:zlib";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.output/public");
const port = Number(process.env.PORT || 4173);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};

async function resolveFile(urlPath) {
  const safe = path.normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, "");
  const base = path.join(root, safe);
  if (!base.startsWith(root)) return null;
  for (const candidate of [base, path.join(base, "index.html"), `${base}.html`]) {
    const info = await stat(candidate).catch(() => null);
    if (info?.isFile()) return candidate;
  }
  return null;
}

createServer(async (req, res) => {
  const { pathname } = new URL(req.url ?? "/", "http://localhost");
  const file = await resolveFile(pathname);
  const target = file ?? path.join(root, "404.html");
  const ext = path.extname(target);
  const compress =
    /\bgzip\b/.test(String(req.headers["accept-encoding"])) &&
    /\.(html|js|css|json|webmanifest|svg|xml|txt)$/.test(target);
  res.writeHead(file ? 200 : 404, {
    "content-type": TYPES[ext] ?? "application/octet-stream",
    ...(compress && { "content-encoding": "gzip", vary: "accept-encoding" }),
    "cache-control": target.includes(`${path.sep}assets${path.sep}`)
      ? "public, max-age=31536000, immutable"
      : "no-cache",
  });
  const stream = createReadStream(target);
  (compress ? stream.pipe(createGzip()) : stream).pipe(res);
}).listen(port, () => {
  console.log(`Serving ${path.relative(process.cwd(), root)} at http://localhost:${port}`);
});
