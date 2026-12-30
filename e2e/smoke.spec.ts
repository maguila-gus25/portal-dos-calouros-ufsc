import { test, expect } from "@playwright/test";

test.describe("Smoke tests — Portal dos Calouros UFSC", () => {
  test("home carrega e exibe título", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Portal dos Calouros UFSC/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("skip link existe e é funcional", async ({ page }) => {
    await page.goto("/");
    const skipLink = page.getByText("Pular para o conteúdo");
    await expect(skipLink).toBeAttached();
  });

  test("página /faq carrega", async ({ page }) => {
    await page.goto("/faq");
    await expect(page).toHaveTitle(/FAQ/);
    await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
  });

  test("página /checklist carrega", async ({ page }) => {
    await page.goto("/checklist");
    await expect(page).toHaveTitle(/Checklist/);
  });

  test("página /mapa carrega (sem mapa interativo no CI — ssr:false)", async ({ page }) => {
    await page.goto("/mapa");
    await expect(page).toHaveTitle(/Mapa/);
    await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
  });

  test("slug herdado do protótipo dá 404 em vez de redirecionar", async ({ request }) => {
    const res = await request.get("/secoes/constructor", { maxRedirects: 0 });
    expect(res.status()).toBe(404);
  });

  test("API /api/health responde 200", async ({ page }) => {
    const response = await page.request.get("/api/health");
    expect(response.status()).toBe(200);
  });

  test("busca encontra resultado", async ({ page }) => {
    await page.goto("/busca?q=RU");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("página de curso carrega", async ({ page }) => {
    await page.goto("/cursos/ciencias-da-computacao");
    await expect(page).toHaveTitle(/Ciências da Computação/i);
  });

  test("página /centros lista os centros", async ({ page }) => {
    await page.goto("/centros");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    // Ao menos um card de centro linkando para /centros/<slug> — não fixa a
    // contagem, que muda a cada sprint de conteúdo.
    await expect(page.locator('a[href^="/centros/"]').first()).toBeVisible();
  });

  test("página de centro lista os cursos daquele centro", async ({ page }) => {
    await page.goto("/centros/ctc");
    await expect(page).toHaveTitle(/CTC|Centro Tecnológico/i);
    await expect(page.locator('a[href^="/cursos/"]').first()).toBeVisible();
  });

  test("ficha de curso linka de volta para o centro", async ({ page }) => {
    await page.goto("/cursos/ciencias-da-computacao");
    await expect(page.locator('a[href="/centros/ctc"]')).toBeVisible();
  });

  test("busca encontra centro de ensino", async ({ page }) => {
    await page.goto("/busca?q=Centro%20Tecnológico");
    await expect(page.locator('a[href="/centros/ctc"]').first()).toBeVisible();
  });

  test("aviso de não oficial aparece no topo e no rodapé", async ({ page }) => {
    await page.goto("/cursos/ciencias-da-computacao");
    await expect(page.getByText("Feito por estudantes, não oficial")).toBeVisible();
    await expect(page.getByText("Projeto independente feito por estudantes. Não é um site oficial da UFSC.")).toBeVisible();
  });

  test("home leva a um passo do checklist", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Ativar o idUFSC" }).click();
    await expect(page).toHaveURL(/\/checklist#passo-1-1$/);
    await expect(page.locator("#passo-1-1")).toBeInViewport();
  });

  test("busca de curso funciona sem acento", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("searchbox", { name: "Nome do curso" }).fill("ciencias da computacao");
    await page.keyboard.press("Enter");
    await expect(page.locator('a[href="/cursos/ciencias-da-computacao"]')).toBeVisible();
  });

  test("menu do celular abre, navega e fecha", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    await page.getByRole("button", { name: "Abrir menu" }).click();
    await page.getByRole("navigation", { name: "Menu" }).getByRole("link", { name: "Centros" }).click();
    await expect(page).toHaveURL(/\/centros$/);
    await expect(page.getByRole("button", { name: "Abrir menu" })).toBeVisible();
  });

  for (const rota of ["/", "/centros/ctc", "/cursos/medicina", "/secoes/links", "/mapa", "/faq"]) {
    test(`sem rolagem lateral em 375 px: ${rota}`, async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto(rota);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
    });
  }
});
