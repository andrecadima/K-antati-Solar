import { chromium, expect } from "@playwright/test";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
const out = "output/qa/round2";
mkdirSync(out, { recursive: true });
const base = "http://127.0.0.1:3102",
  b = await chromium.launch({ headless: true, channel: "chrome" }),
  c = await b.newContext({ viewport: { width: 1440, height: 900 } }),
  p = await c.newPage();
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
const shot = async (name) => {
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(700);
  await p.screenshot({ path: out + "/" + name + ".png" });
  console.log(name);
};
const section = async (id) => {
  await p.evaluate((id) => {
    const e = document.getElementById(id);
    scrollTo({
      top:
        e.getBoundingClientRect().top +
        scrollY -
        (innerWidth < 768
          ? id.startsWith("etapa-")
            ? 60 +
              (document.querySelector(".stage-sticky")?.getBoundingClientRect()
                .height || 0) +
              16
            : 60
          : 72),
      behavior: "instant",
    });
  }, id);
  await p.waitForTimeout(1400);
};
await p.goto(base, { waitUntil: "networkidle" });
await shot("D01-hero");
const render = [];
for (let i = 1; i <= 8; i++) {
  await section("etapa-" + i);
  await shot("D-etapa-" + i);
  render.push(await p.evaluate(() => window.kantatiRender));
}
for (const id of [
  "beneficios",
  "tecnologia",
  "soluciones",
  "nosotros",
  "contacto",
]) {
  await section(id);
  await shot("D-" + id);
}
await section("tecnologia");
await p.getByRole("button", { name: "Cara posterior", exact: true }).click();
await shot("D-modulo-posterior");
await p.locator(".conversion").scrollIntoViewIfNeeded();
await shot("D-conversion");
await section("contacto");
await p
  .getByRole("button", {
    name: "Quiero energía solar en mi hogar",
    exact: true,
  })
  .click();
await expect(p.locator(".error-summary")).toHaveText(
  "Revisa los campos indicados.",
);
await expect(
  p.getByRole("button", {
    name: "Quiero energía solar en mi hogar",
    exact: true,
  }),
).toBeEnabled();
await shot("D-form-errors");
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
await shot("D-form-success");
for (const [name, selector] of [
  ["hero", ".hero-actions .primary"],
  ["nav", ".nav a"],
  ["stage", ".stage-dots button"],
  ["field", "input[name=name]"],
  ["consent", "input[name=consent]"],
]) {
  await p.goto(base);
  const el = p.locator(selector).first();
  await el.scrollIntoViewIfNeeded();
  await p.keyboard.press("Tab");
  await el.focus();
  await shot("focus-" + name);
}
await p.setViewportSize({ width: 390, height: 844 });
await p.goto(base, { waitUntil: "networkidle" });
await shot("M01-hero");
await p.getByRole("button", { name: "Abrir menú" }).click();
await shot("M-menu");
await p.keyboard.press("Escape");
for (const id of ["etapa-1", "etapa-5", "etapa-8"]) {
  await section(id);
  await shot("M-" + id);
}
await p.locator(".conversion").scrollIntoViewIfNeeded();
await shot("M-conversion");
await section("contacto");
await p
  .getByRole("button", {
    name: "Quiero energía solar en mi hogar",
    exact: true,
  })
  .click();
await expect(p.locator(".error-summary")).toHaveText(
  "Revisa los campos indicados.",
);
await shot("M-form-errors");
await p.getByLabel("Nombre completo").fill("Móvil de prueba");
await p.getByLabel("Teléfono o celular").fill("70000011");
await p.getByLabel("Zona o barrio").fill("Zona ensayo");
await p.getByRole("checkbox").check();
await p
  .getByRole("button", {
    name: "Quiero energía solar en mi hogar",
    exact: true,
  })
  .click();
await expect(
  p.getByRole("heading", { name: "¡Gracias, Móvil!" }),
).toBeInViewport();
await shot("M-form-success");
const sizes = [];
for (const width of [360, 320]) {
  await p.setViewportSize({ width, height: 800 });
  await p.goto(base);
  await shot("w" + width + "-hero");
  await section("contacto");
  await shot("w" + width + "-form");
  sizes.push({
    width,
    scrollWidth: await p.evaluate(() => document.documentElement.scrollWidth),
  });
  if (width === 360) {
    await section("etapa-5");
    await shot("w360-etapa5");
  }
}
await p.setViewportSize({ width: 1280, height: 900 });
await p.goto(base);
await p.evaluate(() => (document.body.style.zoom = "2"));
await shot("zoom200-hero");
await section("contacto");
await shot("zoom200-form");
await p.evaluate(() => (document.body.style.zoom = "1"));
await p.setViewportSize({ width: 1920, height: 1080 });
await p.goto(base + "/presentacion");
await shot("presentation1920");
for (let i = 0; i < 3; i++) await p.keyboard.press("ArrowRight");
await shot("presentation-technology");
for (let i = 0; i < 13; i++) await p.keyboard.press("ArrowRight");
await shot("presentation-cta");
await p.getByRole("button", { name: "Abrir formulario" }).click();
await shot("presentation-kiosk");
await p.getByRole("button", { name: "Cerrar formulario" }).click();
await p.setViewportSize({ width: 1280, height: 720 });
await shot("presentation1280");
await p.setViewportSize({ width: 1440, height: 900 });
await p.emulateMedia({ reducedMotion: "reduce" });
await p.goto(base);
await section("etapa-4");
await shot("reduced-before");
await p.getByRole("button", { name: "Etapa 5: Módulos", exact: true }).click();
await shot("reduced-after");
const reduced = await p
  .locator(".button")
  .first()
  .evaluate((el) => getComputedStyle(el).transitionDuration);
await p.goto(base + "/admin");
await p
  .getByLabel("Contraseña", { exact: true })
  .fill(readFileSync("data/admin-initial-password.txt", "utf8").trim());
await p.getByRole("button", { name: "Ingresar", exact: true }).click();
await expect(
  p.getByRole("heading", { name: "Solicitudes", exact: true }),
).toBeVisible();
const qaLeads = await (await p.request.get(base + "/api/admin/leads")).json();
for (const l of qaLeads.leads) {
  if (["Aceptación de prueba", "Móvil de prueba"].includes(l.name))
    await p.request.delete(base + "/api/admin/leads", {
      headers: { Origin: base },
      data: { id: l.id },
    });
}
await p.reload();
await p.waitForTimeout(500);
await shot("admin-list");
await p
  .getByRole("button", { name: "Solicitud de prueba 12", exact: true })
  .click();
await p.locator(".drawer").evaluate((el) => (el.scrollTop = 0));
await shot("admin-top");
await p.keyboard.press("Tab");
await p.getByRole("button", { name: "Cerrar detalle" }).focus();
await shot("focus-drawer-close");
await p.setViewportSize({ width: 390, height: 844 });
await shot("admin-mobile-top");
await p.getByRole("button", { name: "Cerrar detalle" }).click();
await shot("admin-mobile-list");
await p.getByRole("searchbox").fill("zzzz-no-resultados");
await shot("admin-no-results");
await b.close();
const disabled = await chromium.launch({
    headless: true,
    channel: "chrome",
    args: ["--disable-webgl"],
  }),
  q = await disabled.newPage({ viewport: { width: 1440, height: 900 } });
await q.goto(base);
await q.waitForTimeout(600);
await q.screenshot({ path: out + "/fallback-hero.png" });
await q.locator("#etapa-4").scrollIntoViewIfNeeded();
await q.screenshot({ path: out + "/fallback-stage4.png" });
await q.locator("#tecnologia").scrollIntoViewIfNeeded();
await q.getByRole("button", { name: "Cara posterior", exact: true }).click();
await q.screenshot({ path: out + "/fallback-module-back.png" });
await disabled.close();
writeFileSync(
  out + "/evidence.json",
  JSON.stringify(
    { errors, render, sizes, reducedTransition: reduced },
    null,
    2,
  ),
);
console.log("Capturas de aceptación terminadas.", errors);
