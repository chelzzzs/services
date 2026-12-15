import { test, expect } from "@playwright/test";

test("renderiza a home e incrementa o contador", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const button = page.getByRole("button", { name: /cliques: 0/i });
  await button.click();
  await expect(page.getByRole("button", { name: /cliques: 1/i })).toBeVisible();
});
