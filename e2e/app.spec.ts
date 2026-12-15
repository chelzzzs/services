import { test, expect } from "@playwright/test";

test("mostra os quatro serviços e o contato", async ({ page }) => {
  await page.goto("./");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("trabalho repetitivo");

  for (const title of [
    "Desenvolvimento de aplicativos",
    "Automações e integrações entre sistemas",
    "ERP e CRM",
    "Modelagem de dados",
  ]) {
    await expect(page.getByRole("heading", { level: 3, name: title })).toBeAttached();
  }

  const whatsapp = page.getByRole("link", { name: /whatsapp/i }).first();
  await expect(whatsapp).toHaveAttribute("href", /^https:\/\/wa\.me\/5541997715411/);
});

test("etapas manuais viram automáticas ao rolar o impacto", async ({ page }) => {
  await page.goto("./");
  const caption = page.locator(".impact__visual figcaption strong");
  await expect(caption).toHaveText("6 etapas feitas à mão");

  await page.evaluate(() => {
    const section = document.getElementById("impacto")!;
    window.scrollTo({ top: section.offsetTop + section.offsetHeight - window.innerHeight, behavior: "instant" });
  });
  await expect(caption).toHaveText("Nenhuma etapa feita à mão");
});

test("texto sem travessão", async ({ page }) => {
  await page.goto("./");
  const text = await page.locator("body").innerText();
  expect(text).not.toContain("—");
});

test("fim da página tem chamada de contato com WhatsApp e e-mail", async ({ page }) => {
  await page.goto("./");
  const contact = page.locator("#contato");
  await expect(contact.getByRole("heading", { name: "Vamos conversar?" })).toBeVisible();
  await expect(contact.getByRole("link", { name: /whatsapp/i })).toBeVisible();
  await expect(contact.getByRole("link", { name: /@gmail\.com/ })).toHaveAttribute("href", /^mailto:/);
});

test("projetos incluem o Painel do Paciente", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("#projetos").getByRole("heading", { name: "Painel do Paciente" })).toBeAttached();
});
