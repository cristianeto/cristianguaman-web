// Draws public/og/<locale>.png and src/app/apple-icon.png. Run it again when the name, the role
// or the areas of work change: node scripts/share-images.mjs
import { mkdir, readFile } from "node:fs/promises";

import { chromium } from "@playwright/test";

import { profile } from "../src/content/profile.ts";

const read = async (locale) =>
  JSON.parse(await readFile(`src/i18n/messages/${locale}.json`, "utf8"));

const page = (body) => `<!doctype html>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@700&family=Space+Grotesk:wght@400;700&display=block">
<style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 100vw; height: 100vh; background: #07090a; color: #eef3ea; font-family: "Space Grotesk"; }
  .mono { font-family: "JetBrains Mono"; font-weight: 700; color: #b6f23c; }
</style>${body}`;

const browser = await chromium.launch();

async function shoot(path, width, height, body) {
  const tab = await browser.newPage({ viewport: { width, height } });
  await tab.setContent(page(body), { waitUntil: "networkidle" });
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path });
  await tab.close();
}

await mkdir("public/og", { recursive: true });
for (const locale of ["es", "en"]) {
  const { Hero, Meta } = await read(locale);
  await shoot(
    `public/og/${locale}.png`,
    1200,
    630,
    `<div style="height:100%;padding:0 72px;display:flex;flex-direction:column;justify-content:center">
      <div class="mono" style="font-size:36px">${profile.mark}_</div>
      <div style="font-weight:700;font-size:148px;line-height:.98;letter-spacing:-.02em;margin-top:18px">${profile.firstName}<br>${profile.lastName}</div>
      <div style="border-top:4px solid #b6f23c;padding-top:28px;margin-top:36px;font-size:42px;color:#c9d2c4">${Hero.role}</div>
      <div class="mono" style="font-size:32px;margin-top:16px">${Meta.areas}</div>
    </div>`,
  );
}
await shoot(
  "src/app/apple-icon.png",
  180,
  180,
  `<div class="mono" style="height:100%;display:grid;place-items:center;font-size:66px">${profile.mark}_</div>`,
);
await browser.close();
