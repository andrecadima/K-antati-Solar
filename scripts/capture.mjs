import { chromium } from "@playwright/test";
import { writeFileSync } from "node:fs";
const browser = await chromium.launch({ headless: true, channel: "chrome" });
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
});
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto("http://127.0.0.1:3100", { waitUntil: "networkidle" });
await page.screenshot({ path: "output/qa/desktop-hero.png" });
console.log("title", await page.title(), "errors", errors);
await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://127.0.0.1:3100", { waitUntil: "networkidle" });
await page.screenshot({ path: "output/qa/mobile-hero.png" });
console.log(
  "overflow",
  await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    width: innerWidth,
  })),
);
await browser.close();
writeFileSync("output/qa/browser-errors.json", JSON.stringify(errors));
