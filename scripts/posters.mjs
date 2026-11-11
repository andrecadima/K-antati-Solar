import { chromium } from "@playwright/test";
import sharp from "sharp";
const browser = await chromium.launch({ headless: true, channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
for (const spec of [
  ...Array.from({ length: 9 }, (_, i) => ({
    name: "stage-" + (i + 1),
    query: "stage=" + (i + 1),
  })),
  { name: "module-front", query: "product=1" },
  { name: "module-back", query: "product=1&back=1" },
]) {
  await page.goto("http://127.0.0.1:3100/escena/poster?" + spec.query);
  await page.waitForSelector("html[data-ready=true]", { timeout: 20000 });
  await page.waitForTimeout(1800);
  const bytes = await page.locator("canvas").screenshot();
  await sharp(bytes)
    .webp({ quality: 85 })
    .toFile("public/posters/" + spec.name + ".webp");
  await sharp(bytes)
    .resize(780)
    .webp({ quality: 82 })
    .toFile("public/posters/" + spec.name + "-mobile.webp");
  if (spec.name === "stage-9") {
    await sharp(bytes)
      .avif({ quality: 48, effort: 5 })
      .toFile("public/posters/stage-9.avif");
    await sharp(bytes)
      .resize(780)
      .avif({ quality: 34, effort: 6 })
      .toFile("public/posters/stage-9-mobile.avif");
  }
  console.log(spec.name, await page.evaluate(() => window.kantatiRender));
}
await browser.close();
