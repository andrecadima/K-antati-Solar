import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const data = {
  name: "Prueba de feria",
  phone: "70000001",
  zone: "Zona prueba",
  email: "prueba@example.test",
  consent: true,
  comments: "Registro sintético de QA",
};
test("registro persistente, idempotencia, acceso protegido y gestión completa", async ({
  page,
  request,
}) => {
  const origin = { Origin: "http://127.0.0.1:3101" };
  expect((await request.get("/api/admin/leads")).status()).toBe(401);
  expect((await request.get("/api/admin/export")).status()).toBe(401);
  expect(
    (
      await request.post("/api/leads", {
        data,
        headers: { Origin: "https://otro.test" },
      })
    ).status(),
  ).toBe(403);
  expect(
    (
      await request.post("/api/leads", {
        data: { ...data, consent: false },
        headers: { ...origin, "Idempotency-Key": crypto.randomUUID() },
      })
    ).status(),
  ).toBe(400);
  const id = crypto.randomUUID();
  for (let i = 0; i < 2; i++)
    expect(
      (
        await request.post("/api/leads", {
          data,
          headers: { ...origin, "Idempotency-Key": id },
        })
      ).ok(),
    ).toBeTruthy();
  await page.goto("/admin");
  await page
    .getByLabel("Contraseña", { exact: true })
    .fill("Solo-pruebas-2026!");
  await page.getByRole("button", { name: "Ingresar", exact: true }).click();
  await expect(page.getByRole("button", { name: data.name })).toBeVisible();
  const first = await page.request.get("/api/admin/leads");
  const list = (await first.json()).leads;
  expect(
    list.filter((l: { name: string }) => l.name === data.name),
  ).toHaveLength(1);
  await page.reload();
  await page.getByRole("button", { name: data.name }).click();
  await page.getByLabel("Estado de la solicitud").selectOption("Interesado");
  await expect(page.getByLabel("Estado de la solicitud")).toHaveValue(
    "Interesado",
  );
  await page.getByLabel("Agregar nota").fill("Solicitó evaluación técnica.");
  await page.getByRole("button", { name: "Guardar nota" }).click();
  await expect(page.getByText("Solicitó evaluación técnica.")).toBeVisible();
  await page.getByRole("button", { name: "Editar datos" }).click();
  await page.getByLabel("Zona", { exact: true }).fill("Zona actualizada");
  await page.getByRole("button", { name: "Guardar cambios" }).click();
  await expect(
    page.getByRole("dialog").getByText("Zona actualizada", { exact: true }),
  ).toBeVisible();
  const csv = await page.request.get("/api/admin/export");
  expect(await csv.text()).toContain("Zona actualizada");
  expect(await csv.text()).toContain("Solicitó evaluación técnica.");
  await page.screenshot({ path: "output/qa/admin-detail.png" });
  await page
    .getByRole("button", { name: "Eliminar solicitud", exact: true })
    .click();
  await page.getByRole("button", { name: "Eliminar", exact: true }).click();
  await expect(page.getByText("Aún no hay solicitudes.")).toBeVisible();
  await page.getByRole("button", { name: "Cerrar sesión" }).click();
  await expect(
    page.getByRole("heading", { name: "Acceso al CRM" }),
  ).toBeVisible();
  expect((await page.request.get("/api/admin/leads")).status()).toBe(401);
});
test("formulario público y confirmación real", async ({ page }) => {
  await page.goto("/#contacto");
  await page.getByLabel("Nombre completo").fill("Formulario de prueba");
  await page.getByLabel("Teléfono o celular").fill("70000002");
  await page.getByLabel("Zona o barrio").fill("Zona ensayo");
  await page.getByRole("checkbox").check();
  await page
    .getByRole("button", { name: "Quiero energía solar en mi hogar" })
    .click();
  await expect(
    page.getByRole("heading", { name: "¡Gracias, Formulario!" }),
  ).toBeVisible();
  await page.screenshot({ path: "output/qa/contact-success.png" });
});
test("responsive, teclado y presentación", async ({ page }) => {
  for (const width of [320, 360, 390, 768, 1080, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
  }
  await page.goto("/presentacion");
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("heading", { name: "El sol empieza en tu techo." }),
  ).toBeVisible();
  await page.keyboard.press("End");
  await expect(
    page.getByRole("heading", { name: "Gracias por mirar hacia el sol." }),
  ).toBeVisible();
});
test("accesibilidad automatizada pública y login", async ({ page }) => {
  for (const path of ["/", "/admin", "/privacidad", "/presentacion"]) {
    await page.goto(path);
    const scan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      scan.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => n.target),
      })),
    ).toEqual([]);
  }
});

test("etapas por teclado y guía móvil bajo la escena fija", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#instalacion");
  const step = page.getByRole("button", {
    name: "Etapa 5: Módulos",
    exact: true,
  });
  await step.focus();
  await page.keyboard.press("Enter");
  await expect(step).toHaveAttribute("aria-current", "step");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#instalacion");
  await page.reload();
  await page
    .getByLabel("Etapa de instalación", { exact: true })
    .selectOption("5");
  await expect(
    page.getByLabel("Etapa de instalación", { exact: true }),
  ).toHaveValue("5");
  const heading = page.locator("#etapa-5 h3"),
    sticky = page.locator(".stage-sticky");
  await expect(heading).toBeInViewport();
  const h = await heading.boundingBox(),
    s = await sticky.boundingBox();
  expect(h!.y).toBeGreaterThanOrEqual(s!.y + s!.height);
  await sticky.getByRole("button", { name: "Activar 3D", exact: true }).click();
  await expect(sticky.locator("canvas")).toBeVisible();
});
