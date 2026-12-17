import { test, expect } from "@playwright/test";

const pages = [
  { path: "./", lang: "pt-BR", h1: "trabalho repetitivo", whatsapp: "Vi sua página", contato: "Vamos conversar?" },
  { path: "./pt-pt/", lang: "pt-PT", h1: "pela sua equipa", whatsapp: "Vi a sua página", contato: "Vamos conversar?" },
  { path: "./en/", lang: "en", h1: "repetitive work", whatsapp: "I saw your services page", contato: "Let's talk" },
];

for (const p of pages) {
  test(`${p.lang}: abre no idioma certo, com WhatsApp no idioma e sem travessão`, async ({ page }) => {
    await page.goto(p.path);
    await expect(page.locator("html")).toHaveAttribute("lang", p.lang);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(p.h1);
    await expect(page.locator("#contato").getByRole("heading", { name: p.contato })).toBeAttached();

    const href = await page.getByRole("link", { name: /whatsapp/i }).first().getAttribute("href");
    expect(href).toMatch(/^https:\/\/wa\.me\/5541997715411/);
    expect(decodeURIComponent(href!)).toContain(p.whatsapp);

    // o seletor marca o idioma atual
    await expect(page.locator('.lang a[aria-current="page"]')).toHaveAttribute("hreflang", p.lang);

    const text = await page.locator("body").innerText();
    expect(text).not.toContain("—");
  });
}

test("seletor troca de idioma mantendo a seção", async ({ page }) => {
  await page.goto("./#projetos");
  await page.locator(".lang").getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/services\/en\/#projetos$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("#projetos").getByRole("heading", { level: 2 })).toHaveText("Systems in daily use at real companies");

  await page.locator(".lang").getByRole("link", { name: "Português (Portugal)" }).click();
  await expect(page).toHaveURL(/\/services\/pt-pt\/#projetos$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-PT");
});

test("celular: menu com seletor de idioma sem rolagem lateral", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const p of pages) {
    await page.goto(p.path);
    await expect(page.locator(".lang")).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, p.lang).toBeLessThanOrEqual(0);
    // o menu é fixo e não gera rolagem: confere que o botão cabe na tela
    const box = await page.locator(".nav .btn--small").boundingBox();
    expect(box!.x + box!.width, p.lang).toBeLessThanOrEqual(375);
  }
});
