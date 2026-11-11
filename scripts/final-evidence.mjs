import { chromium, expect } from "@playwright/test";
import { readFileSync, writeFileSync } from "node:fs";
const b = await chromium.launch({ headless: true, channel: "chrome" }),
  c = await b.newContext({ viewport: { width: 1440, height: 900 } }),
  p = await c.newPage();
const base = "http://127.0.0.1:3102",
  out = "output/qa/round2/",
  checks = [];
await p.goto(base + "/#nosotros");
await p.waitForTimeout(700);
await p.screenshot({ path: out + "D-nosotros.png" });
for (const [prefix, width, height] of [
  ["D", 1440, 900],
  ["M", 390, 844],
]) {
  await p.setViewportSize({ width, height });
  await p.goto(base + "/#contacto");
  await p.reload();
  await p
    .getByRole("button", {
      name: "Quiero energía solar en mi hogar",
      exact: true,
    })
    .click();
  await expect(p.locator(".error-summary")).toHaveText(
    "Revisa los campos indicados.",
  );
  await expect(p.locator(".error-summary")).toBeFocused();
  checks.push({ viewport: prefix, errorFocused: true });
  await p.screenshot({ path: out + prefix + "-form-errors.png" });
  await p.getByLabel("Nombre completo").fill("Aceptación de prueba");
  await p.getByLabel("Teléfono o celular").fill("70000010");
  await p.getByLabel("Zona o barrio").fill("Zona ensayo");
  await p.getByRole("checkbox").check();
  await p
    .getByRole("button", {
      name: "Quiero energía solar en mi hogar",
      exact: true,
    })
    .click();
  await expect(
    p.getByRole("heading", { name: "¡Gracias, Aceptación!" }),
  ).toBeInViewport();
  await expect(p.locator(".form-success")).toBeFocused();
  checks.push({ viewport: prefix, successFocused: true });
  await p.screenshot({ path: out + prefix + "-form-success.png" });
}
await p.request.post(base + "/api/session", {
  headers: { Origin: base },
  data: {
    password: readFileSync("data/admin-initial-password.txt", "utf8").trim(),
  },
});
const leads = await (await p.request.get(base + "/api/admin/leads")).json();
for (const l of leads.leads) {
  if (l.name === "Aceptación de prueba")
    await p.request.delete(base + "/api/admin/leads", {
      headers: { Origin: base },
      data: { id: l.id },
    });
}
writeFileSync(out + "form-evidence.json", JSON.stringify(checks, null, 2));
await b.close();
console.log("Estados reales y foco comprobados.");
