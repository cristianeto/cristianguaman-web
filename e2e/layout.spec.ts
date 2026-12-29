import { expect, test } from "@playwright/test";

test("switching language keeps the page and is remembered", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("link", { name: "Español" }).click();
  await expect(page).toHaveURL(/\/es$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");

  await page.goto("/");
  await expect(page).toHaveURL(/\/es$/);
});

test("header and footer work with the keyboard", async ({ page }) => {
  await page.goto("/en");
  for (const name of ["Cristian Guamán, home", "Español", "English"]) {
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name })).toBeFocused();
  }
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Switch theme" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveClass(/\blight\b/);
  // The projects and services come between the header and the footer.
  await page.keyboard.press("Tab");
  await expect(page.locator("#work").getByRole("button", { name: "Pause" })).toBeFocused();
  await page.getByRole("button", { name: /Architecture/ }).focus();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "GitHub" })).toBeFocused();
});

for (const width of [320, 768, 1440]) {
  test(`no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });
    await page.goto("/es");

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
