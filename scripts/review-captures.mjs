import { chromium } from "@playwright/test";
import { writeFileSync } from "node:fs";
const browser = await chromium.launch({ headless: true, channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const stats = [];
await page.goto("http://127.0.0.1:3100", { waitUntil: "networkidle" });
await page.waitForTimeout(1400);
await page.screenshot({ path: "output/qa/D01-hero.png" });
for (const section of [
  "beneficios",
  "tecnologia",
  "soluciones",
  "nosotros",
  "contacto",
]) {
  await page.locator("#" + section).scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  await page.screenshot({ path: "output/qa/D-" + section + ".png" });
}
for (let i = 1; i <= 8; i++) {
  await page.locator("#etapa-" + i).scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  await page.screenshot({ path: "output/qa/D-etapa-" + i + ".png" });
  stats.push(await page.evaluate(() => window.kantatiRender));
}
await page.locator("#tecnologia").scrollIntoViewIfNeeded();
await page.getByRole("button", { name: "Cara posterior", exact: true }).click();
await page.waitForTimeout(900);
await page.screenshot({ path: "output/qa/D-modulo-posterior.png" });
await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://127.0.0.1:3100", { waitUntil: "networkidle" });
await page.screenshot({ path: "output/qa/M01-hero.png" });
await page.getByRole("button", { name: "Abrir menú" }).click();
await page.screenshot({ path: "output/qa/M02-menu.png" });
await page.getByRole("button", { name: "Cerrar menú" }).click();
for (const section of [
  "tecnologia",
  "etapa-1",
  "etapa-5",
  "etapa-8",
  "soluciones",
  "contacto",
]) {
  await page.locator("#" + section).scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  await page.screenshot({ path: "output/qa/M-" + section + ".png" });
}
await page.goto("http://127.0.0.1:3100/admin");
await page.screenshot({ path: "output/qa/admin-login.png" });
await page.setViewportSize({ width: 1920, height: 1080 });
await page.goto("http://127.0.0.1:3100/presentacion", {
  waitUntil: "networkidle",
});
await page.waitForTimeout(1400);
await page.screenshot({ path: "output/qa/presentacion-1920.png" });
for (let i = 0; i < 5; i++) await page.keyboard.press("ArrowRight");
await page.waitForTimeout(1200);
await page.screenshot({ path: "output/qa/presentacion-instalacion.png" });
await page.emulateMedia({ reducedMotion: "reduce" });
await page.goto("http://127.0.0.1:3100");
await page.screenshot({ path: "output/qa/reduced-motion.png" });
await browser.close();
const noGL = await chromium.launch({
  headless: true,
  channel: "chrome",
  args: ["--disable-webgl"],
});
const p = await noGL.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://127.0.0.1:3100", { waitUntil: "networkidle" });
await p.screenshot({ path: "output/qa/fallback-no-webgl.png" });
await noGL.close();
writeFileSync(
  "output/qa/render-info.json",
  JSON.stringify({ stats, errors }, null, 2),
);
console.log("Capturas y mediciones generadas; errores:", errors);
