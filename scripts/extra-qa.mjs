import { chromium, expect } from "@playwright/test";
import { readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import AxeBuilder from "@axe-core/playwright";
const b = await chromium.launch({ headless: true, channel: "chrome" }),
  c = await b.newContext({ viewport: { width: 1440, height: 900 } }),
  p = await c.newPage();
await p.goto("http://127.0.0.1:3103/admin");
await p
  .getByLabel("Contraseña", { exact: true })
  .fill(readFileSync("data/admin-initial-password.txt", "utf8").trim());
await p.getByRole("button", { name: "Ingresar", exact: true }).click();
await expect(p.getByText("Aún no hay solicitudes.")).toBeVisible();
await p.screenshot({ path: "output/qa/round2/admin-empty.png" });
const emptyAxe = (
  await new AxeBuilder({ page: p })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze()
).violations;
const urls = { desktop: new Set(), mobile: new Set() };
for (const [kind, width] of [
  ["desktop", 1440],
  ["mobile", 390],
]) {
  const q = await c.newPage();
  await q.setViewportSize({ width, height: 900 });
  q.on("request", (r) => {
    if (r.resourceType() === "script") urls[kind].add(r.url());
  });
  await q.goto("http://127.0.0.1:3102", { waitUntil: "networkidle" });
  await q.waitForTimeout(1500);
  await q.close();
}
const chunks = [...urls.desktop]
  .filter((u) => !urls.mobile.has(u) && u.includes("/_next/static/"))
  .map((u) => {
    const path = ".next/" + new URL(u).pathname.replace("/_next/", "");
    return { path, gzipBytes: gzipSync(readFileSync(path)).length };
  });
await p.emulateMedia({ reducedMotion: "reduce" });
await p.goto("http://127.0.0.1:3102/#instalacion");
await p
  .getByRole("button", { name: "Etapa 4: Montaje estructural", exact: true })
  .click();
await p.waitForTimeout(500);
const before = await p.evaluate(() => window.kantatiRender);
await p.getByRole("button", { name: "Etapa 5: Módulos", exact: true }).click();
await p.waitForTimeout(500);
const after = await p.evaluate(() => window.kantatiRender);
const transition = await p
  .locator(".button")
  .first()
  .evaluate((e) => getComputedStyle(e).transitionDuration);
await b.close();
writeFileSync(
  "output/qa/round2/extra-evidence.json",
  JSON.stringify(
    {
      emptyAxe,
      chunks,
      total3DGzip: chunks.reduce((n, x) => n + x.gzipBytes, 0),
      reduced: { before, after, transition },
    },
    null,
    2,
  ),
);
console.log("Evidencia adicional guardada.");
