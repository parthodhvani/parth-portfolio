/**
 * Regenerates the raster brand assets in /public from favicon.svg and an HTML template:
 * favicon.ico (32px), apple-touch-icon.png (180px), og-image.png (1200x630).
 *
 * Usage: npm run assets
 * Needs a Chromium for Playwright: `npx playwright install chromium`, or set CHROME_PATH.
 */
import { chromium } from "playwright";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = (file) => path.join(root, "public", file);
const font = async (pkg, file) =>
  `data:font/woff2;base64,${(await readFile(path.join(root, "node_modules", pkg, "files", file))).toString("base64")}`;
const geist = await font("@fontsource-variable/geist", "geist-latin-wght-normal.woff2");
const geistMono = await font(
  "@fontsource-variable/geist-mono",
  "geist-mono-latin-wght-normal.woff2",
);

const svg = await readFile(pub("favicon.svg"), "utf8");
const profileSource = await readFile(path.join(root, "src/content/profile.ts"), "utf8");
const pick = (key) => profileSource.match(new RegExp(`${key}: "([^"]+)"`))[1];
const name = pick("name");
const title = pick("title");
const location = pick("location");

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
);

async function renderPng(html, width, height) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(html, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const buffer = await page.screenshot({ type: "png", omitBackground: true });
  await page.close();
  return buffer;
}

const iconHtml = (
  size,
  padding,
) => `<!doctype html><html><body style="margin:0;background:${padding ? "#0a0e14" : "transparent"}">
  <div style="width:${size}px;height:${size}px;display:grid;place-items:center">
    <div style="width:${size - padding * 2}px;height:${size - padding * 2}px">${svg.replace("<svg ", '<svg width="100%" height="100%" ')}</div>
  </div></body></html>`;

/** Wrap a PNG in a single-image ICO container (supported by every current browser). */
function pngToIco(png, size) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0);
  entry.writeUInt8(size >= 256 ? 0 : size, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(png.length, 8);
  entry.writeUInt32LE(22, 12);
  return Buffer.concat([header, entry, png]);
}

await writeFile(pub("favicon.ico"), pngToIco(await renderPng(iconHtml(32, 0), 32, 32), 32));
await writeFile(pub("apple-touch-icon.png"), await renderPng(iconHtml(180, 18), 180, 180));
await writeFile(pub("icon-512.png"), await renderPng(iconHtml(512, 48), 512, 512));

const ogHtml = `<!doctype html><html><head><style>
  @font-face { font-family: Geist; src: url(${geist}); font-weight: 100 900; }
  @font-face { font-family: GeistMono; src: url(${geistMono}); font-weight: 100 900; }
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; background: #0a0e14; color: #e8edf3; font-family: Geist; overflow: hidden; position: relative; }
  .grid { position: absolute; inset: 0; background-image: linear-gradient(to right, rgb(255 255 255 / .045) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / .045) 1px, transparent 1px); background-size: 60px 60px; mask-image: radial-gradient(80% 90% at 25% 20%, #000 30%, transparent 80%); }
  .glow { position: absolute; width: 900px; height: 600px; left: -250px; top: -260px; background: radial-gradient(closest-side, rgb(45 212 191 / .18), transparent); }
  .glow2 { position: absolute; width: 700px; height: 500px; right: -220px; bottom: -260px; background: radial-gradient(closest-side, rgb(167 139 250 / .14), transparent); }
  .wrap { position: absolute; inset: 72px 80px; display: flex; flex-direction: column; justify-content: space-between; }
  .top { display: flex; align-items: center; gap: 18px; }
  .mark { width: 56px; height: 56px; }
  .name { font-size: 26px; font-weight: 600; letter-spacing: -.02em; }
  .role { font-family: GeistMono; font-size: 17px; color: #8692a3; margin-top: 4px; }
  h1 { font-size: 74px; line-height: 1.02; letter-spacing: -.04em; font-weight: 600; max-width: 980px; }
  h1 span { color: #8692a3; }
  .stack { display: flex; gap: 12px; flex-wrap: wrap; }
  .chip { font-family: GeistMono; font-size: 17px; color: #a3aebd; border: 1px solid rgb(255 255 255 / .14); border-radius: 10px; padding: 8px 14px; background: rgb(255 255 255 / .03); }
  .chip.accent { color: #5eead4; border-color: rgb(94 234 212 / .45); background: rgb(94 234 212 / .08); }
</style></head><body>
  <div class="grid"></div><div class="glow"></div><div class="glow2"></div>
  <div class="wrap">
    <div class="top"><div class="mark">${svg.replace("<svg ", '<svg width="100%" height="100%" ')}</div>
      <div><div class="name">${name}</div><div class="role">${title} · ${location.split(",")[0]}, India</div></div></div>
    <h1>Backends for websites, stores <span>and the APIs that connect them.</span></h1>
    <div class="stack">
      <span class="chip accent">PHP</span><span class="chip accent">Laravel</span><span class="chip accent">WordPress</span>
      <span class="chip">WooCommerce</span><span class="chip">Shopify</span><span class="chip">REST APIs</span><span class="chip">MySQL</span><span class="chip">Headless CMS</span>
    </div>
  </div>
</body></html>`;

const ogPage = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await ogPage.setContent(ogHtml, { waitUntil: "load" });
await ogPage.evaluate(() => document.fonts.ready);
await ogPage.screenshot({ path: pub("og-image.png"), type: "png" });

await browser.close();
console.log(
  "Brand assets written to public/: favicon.ico, apple-touch-icon.png, icon-512.png, og-image.png",
);
