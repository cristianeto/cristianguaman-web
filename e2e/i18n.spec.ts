import { expect, test } from "@playwright/test";

test.describe("Spanish browser", () => {
  test.use({ locale: "es-ES" });

  test("root goes to /es", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/es$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
  });
});

test.describe("unsupported language", () => {
  test.use({ locale: "fr-FR" });

  test("root goes to /en", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
  });
});

test("remembers the chosen language", async ({ page }) => {
  await page.goto("/es");
  await page.goto("/");
  await expect(page).toHaveURL(/\/es$/);
});

test("tells search engines about the other language", async ({ request }) => {
  const links = (await request.get("/en")).headers()["link"];
  expect(links).toContain('hreflang="es"');
  expect(links).toContain('hreflang="en"');
});
