/**
 * After `vite build`: expose the prerendered /404 page as 404.html, the file
 * static hosts (Cloudflare Pages, Netlify, GitHub Pages, ...) serve for unknown URLs.
 */
import { copyFile, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const publicDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.output/public");

await copyFile(path.join(publicDir, "404/index.html"), path.join(publicDir, "404.html"));
await rm(path.join(publicDir, "404"), { recursive: true });
console.log("404.html written to .output/public");
