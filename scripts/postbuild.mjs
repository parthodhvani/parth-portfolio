
/**
 * After `vite build`:
 * Expose the prerendered /404 page as 404.html for static hosts
 * (Cloudflare Pages, Netlify, GitHub Pages, etc.).
 *
 * On platforms such as Vercel, the 404 page may be handled
 * through server-side routing, so the static file is optional.
 */

import { copyFile, rm, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const publicDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../.output/public"
);

const source = path.join(publicDir, "404", "index.html");
const destination = path.join(publicDir, "404.html");
const notFoundDir = path.join(publicDir, "404");

try {
  await access(source);

  await copyFile(source, destination);

  await rm(notFoundDir, {
    recursive: true,
    force: true,
  });

  console.log("404.html successfully generated.");
} catch (error) {
  if (error.code === "ENOENT") {
    console.log(
      "No prerendered 404/index.html found. Skipping static 404 generation."
    );
  } else {
    throw error;
  }
}
