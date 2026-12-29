import { expect, test } from "@playwright/test";

const html = "html";

test("first visit is dark", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator(html)).toHaveClass(/\bdark\b/);
});

test("the chosen theme is there from the first frame", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("button", { name: "Switch theme" }).click();
  await expect(page.locator(html)).toHaveClass(/\blight\b/);

  // Without the app's JavaScript only the inline theme script runs, as on the first paint.
  await page.route("**/_next/static/**/*.js", (route) => route.abort());
  await page.reload();
  await expect(page.locator(html)).toHaveClass(/\blight\b/);
});
