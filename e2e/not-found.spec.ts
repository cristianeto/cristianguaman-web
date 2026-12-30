import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("an unknown address gets the site's own 404, with a way home", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const response = await page.goto("/es/algo-que-no-existe");

  expect(response!.status()).toBe(404);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { name: "Página no encontrada" })).toBeAttached();
  // The sections are not here: the links of the header go to them.
  await expect(page.getByRole("link", { name: "Hablemos" })).toHaveAttribute("href", "/es#contact");
  for (const theme of ["dark", "light"]) {
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations, theme).toEqual([]);
    await page.getByRole("button", { name: "Cambiar tema" }).click();
  }

  await page.getByRole("link", { name: "Volver al inicio" }).click();
  await expect(page).toHaveURL(/\/es$/);
});

test("an address without language is answered in the visitor's", async ({ page }) => {
  const response = await page.goto("/nothing-here");

  expect(response!.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Back to home" })).toBeVisible();
});
