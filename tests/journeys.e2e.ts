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
  const origin = { Origin: "http://127.0.0.1:3104" };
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
    page.getByRole("heading", { name: "Un módulo. Dos caras al sol." }),
  ).toBeVisible();
  await page.keyboard.press("End");
  await expect(
    page.getByRole("heading", {
      name: "Tu hogar puede dar el siguiente paso.",
    }),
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

test("seis etapas con scroll nativo, 3D automático móvil y presentación guiada", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#instalacion");
  const rail = page.getByRole("navigation", { name: "Etapas de instalación" });
  for (let i = 1; i <= 6; i++) {
    await rail.getByRole("link", { name: "Etapa " + i, exact: true }).click();
    await expect(page.locator(".cx-install-story")).toHaveAttribute(
      "data-active-stage",
      String(i),
    );
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  for (let i = 1; i <= 6; i++) {
    await page
      .locator("#etapa-" + i)
      .evaluate((el) =>
        el.scrollIntoView({ block: "start", behavior: "instant" }),
      );
    await expect(page.locator(".cx-install-story")).toHaveAttribute(
      "data-active-stage",
      String(i),
    );
  }
  await page.locator("#etapa-4").scrollIntoViewIfNeeded();
  const scene = page.locator(".cx-install-sticky");
  await expect(scene.locator("canvas")).toBeVisible();
  await expect(scene.locator(".cx-scene")).toHaveAttribute("data-live", "true");
  await scene
    .getByRole("button", { name: "Versión estática", exact: true })
    .click();
  await expect(scene.locator("canvas")).toHaveCount(0);
  await expect(
    scene.getByRole("button", { name: "Activar 3D", exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(scene.locator("canvas")).toBeVisible();
  await page.goto("/presentacion");
  await page.keyboard.press("3");
  await expect(page.locator(".cx-deck-house canvas")).toBeVisible();
  for (let i = 1; i <= 6; i++) {
    await expect(page.locator(".cx-deck-copy .cx-label")).toContainText(
      "ETAPA " + i + " / 6",
    );
    if (i < 6) await page.keyboard.press("ArrowRight");
  }
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("heading", { name: "Un solo equipo." }),
  ).toBeVisible();
  await page.keyboard.press("End");
  await page.getByRole("button", { name: "Abrir formulario" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
});
test("menú accesible, error de formulario y fallback sin WebGL", async ({
  page,
  browser,
}) => {
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menú" });
  await menu.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await page.locator("#contacto").scrollIntoViewIfNeeded();
  await page
    .getByRole("button", { name: "Quiero energía solar en mi hogar" })
    .click();
  await expect(page.getByRole("alert")).toBeVisible();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  await context.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      ...args: Parameters<typeof original>
    ) {
      if (String(args[0]).startsWith("webgl")) return null;
      return original.apply(this, args);
    } as typeof original;
  });
  const fallback = await context.newPage();
  await fallback.goto("http://127.0.0.1:3104/#etapa-6");
  await expect(
    fallback
      .locator(".cx-install-sticky")
      .getByRole("button", { name: "Vista ilustrativa" }),
  ).toBeVisible();
  await expect(fallback.locator("#etapa-6 h3")).toBeVisible();
  await expect(fallback.locator("canvas")).toHaveCount(0);
  await context.close();
});
test("contenido y pósters disponibles sin JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:3104/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".cx-step>img")).toHaveCount(6);
  for (const img of await page.locator(".cx-step>img").all()) {
    await img.scrollIntoViewIfNeeded();
    await expect(img).toBeVisible();
    expect(
      await img.evaluate(
        (n: HTMLImageElement) => n.complete && n.naturalWidth > 0,
      ),
    ).toBeTruthy();
  }
  await context.close();
});

test("la barra cubre el pie del hero al navegar a Tecnología", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const bar = page.locator(".cx-nav");
  await page.goto("/#tecnologia");
  await expect(bar).toHaveCSS("background-color", "rgb(8, 18, 31)");
  await page.goto("/");
  await expect(bar).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await page.getByRole("link", { name: "DESLIZA", exact: true }).click();
  await expect(bar).toHaveCSS("background-color", "rgb(8, 18, 31)");
  await page.getByRole("button", { name: "Menú" }).click();
  await page
    .getByRole("navigation", { name: "Navegación principal" })
    .getByRole("link", { name: "Tecnología" })
    .click();
  await expect(bar).toHaveCSS("background-color", "rgb(8, 18, 31)");
  await page.screenshot({
    path: "output/cinematic/desktop-tecnologia-corrected.png",
  });
});

test("el módulo activa 3D en móvil también con ahorro de datos", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "connection", {
      configurable: true,
      value: { saveData: true },
    }),
  );
  await page.goto("/#tecnologia");
  const module = page.locator(".cx-product-scene");
  await module.scrollIntoViewIfNeeded();
  await expect(module.locator("canvas")).toBeVisible();
  await expect(module).toHaveAttribute("data-live", "true");
});

test("3D sigue activo y anima después de una pausa entre etapas", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#etapa-1");
  const shell = page.locator(".cx-install-sticky .cx-scene");
  await expect(
    shell.getByRole("button", { name: "Versión estática", exact: true }),
  ).toBeVisible();
  // Regression: the demand-loop idle gap used to trigger the four-second slow-frame fallback.
  await page.waitForTimeout(5500);
  await page
    .locator("#etapa-2")
    .evaluate((el) =>
      el.scrollIntoView({ block: "start", behavior: "instant" }),
    );
  await expect(shell).toHaveAttribute("data-stage-view", "2");
  await expect(shell).toHaveAttribute("data-live", "true");
  await page.waitForTimeout(800);
  await expect(shell.locator("canvas")).toBeVisible();
  await expect(
    shell.getByRole("button", { name: "Versión estática", exact: true }),
  ).toBeVisible();
});
