import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const scrolled = (page: Page) => page.evaluate(() => Math.round(window.scrollY));
const goDown = (page: Page) =>
  page.evaluate(() => window.scrollTo({ top: 2500, behavior: "instant" }));

test("the key appears below the first screen and takes the visitor up", async ({ page }) => {
  await page.goto("/es");
  const key = page.getByRole("link", { name: "Volver arriba" });
  await expect(key).toBeHidden();

  // The page may still be settling after the load, which can undo the first scroll.
  await expect(async () => {
    await goDown(page);
    await expect(key).toBeVisible({ timeout: 500 });
  }).toPass();
  await key.click();

  await expect.poll(() => scrolled(page)).toBe(0);
  await expect(key).toBeHidden();
});

test("the key works from the keyboard and passes axe", async ({ page }) => {
  // Without motion, so axe never reads the header switch half way through appearing.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  await goDown(page);
  const key = page.getByRole("link", { name: "Back to top" });
  await expect(key).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

  await key.focus();
  await page.keyboard.press("Enter");

  await expect.poll(() => scrolled(page)).toBe(0);
});

test("the mark in the header goes back to the start without reloading", async ({ page }) => {
  await page.goto("/es");
  await page.evaluate(() => Object.assign(window, { stayed: true }));
  await goDown(page);

  await page.getByRole("link", { name: "Cristian Guamán, inicio" }).click();

  await expect.poll(() => scrolled(page)).toBe(0);
  expect(await page.evaluate(() => "stayed" in window)).toBe(true);
});
