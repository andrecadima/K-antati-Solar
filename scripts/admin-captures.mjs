import { chromium } from "@playwright/test";
import { readFileSync, writeFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
const browser = await chromium.launch({ headless: true, channel: "chrome" });
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
});
const page = await context.newPage();
const origin = "http://127.0.0.1:3102";
await page.goto(origin + "/admin");
await page
  .getByLabel("Contraseña", { exact: true })
  .fill(readFileSync("data/admin-initial-password.txt", "utf8").trim());
await page.getByRole("button", { name: "Ingresar", exact: true }).click();
await page.getByRole("heading", { name: "Solicitudes", exact: true }).waitFor();
const existing = await (
  await page.request.get(origin + "/api/admin/leads")
).json();
if (existing.leads.length === 0) {
  for (let i = 0; i < 12; i++) {
    await page.request.post(origin + "/api/leads", {
      headers: { Origin: origin, "Idempotency-Key": crypto.randomUUID() },
      data: {
        name: "Solicitud de prueba " + String(i + 1).padStart(2, "0"),
        phone: "700000" + String(i + 10),
        zone: ["Zona norte", "Zona central", "Zona sur"][i % 3],
        email: "prueba" + i + "@example.test",
        bill: 200 + i * 25,
        channel: "WhatsApp",
        comments: "Datos sintéticos para revisión visual, no contactar.",
        consent: true,
      },
    });
  }
}
const data = await (await page.request.get(origin + "/api/admin/leads")).json();
for (let i = 0; i < data.leads.length; i++) {
  if (i > 4)
    await page.request.patch(origin + "/api/admin/leads", {
      headers: { Origin: origin },
      data: {
        id: data.leads[i].id,
        status: i < 8 ? "Contactado" : i < 10 ? "Interesado" : "No interesado",
      },
    });
}
await page.reload();
await page
  .getByRole("button", { name: "Solicitud de prueba 12", exact: true })
  .waitFor();
await page.screenshot({ path: "output/qa/admin-list-12.png" });
const axe = await new AxeBuilder({ page })
  .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
  .analyze();
await page
  .getByRole("button", { name: "Solicitud de prueba 12", exact: true })
  .click();
await page
  .getByLabel("Agregar nota")
  .fill("Interés en evaluación residencial.");
await page.getByRole("button", { name: "Guardar nota" }).click();
await page
  .locator(".note p")
  .filter({ hasText: "Interés en evaluación residencial." })
  .first()
  .waitFor();
await page.screenshot({ path: "output/qa/admin-detail.png" });
await page
  .getByRole("button", { name: "Eliminar solicitud", exact: true })
  .click();
await page.screenshot({ path: "output/qa/admin-delete.png" });
await page.getByRole("button", { name: "Cancelar", exact: true }).click();
await page.setViewportSize({ width: 390, height: 844 });
await page.screenshot({ path: "output/qa/admin-mobile-detail.png" });
await page.getByRole("button", { name: "Cerrar detalle" }).click();
await page.screenshot({ path: "output/qa/admin-mobile-list.png" });
writeFileSync(
  "output/qa/admin-axe.json",
  JSON.stringify(axe.violations, null, 2),
);
console.log(
  "Admin QA: 12 registros sintéticos, violaciones axe:",
  axe.violations.length,
);
await browser.close();
