import { expect, test } from "@playwright/test";

const NAMES = ["IA aplicada", "Presencia", "Sistemas", "Integraciones", "Mejora", "Arquitectura"];

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the AI line, the six services and the four steps are readable", async ({ page }) => {
    await page.goto("/es");

    await expect(page.getByText("+ IA aplicada: asistentes")).toBeVisible();
    for (const text of ["IA que te ahorra trabajo", "Arquitectura de soluciones"]) {
      await expect(page.getByText(text)).toBeVisible();
    }
    await expect(page.locator("#process li")).toHaveCount(4);
  });
});

test("services keep their order and names, with one open at a time", async ({ page }) => {
  await page.goto("/es");
  const buttons = page.locator("#services h3 button");
  await expect(buttons).toHaveText(NAMES.map((name, i) => `0${i + 1}${name}`));
  for (const button of await buttons.all()) await expect(button).toBeVisible();

  const systems = page.getByRole("button", { name: /Sistemas/ });
  await systems.focus();
  await expect(systems).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator('#services [aria-expanded="true"]')).toHaveCount(1);
  await expect(page.getByText("Deja de hacerlo a mano")).toBeVisible();
});

test("the panels take turns and can be paused", async ({ page }) => {
  await page.goto("/en");
  await page.locator("#services").scrollIntoViewIfNeeded();
  await page.mouse.move(2, 2);

  const presence = page.getByRole("button", { name: /Presence/ });
  await expect(presence).toHaveAttribute("aria-expanded", "true", { timeout: 9000 });
  await page.locator("#services").getByRole("button", { name: "Pause" }).click();
  await expect(page.getByTestId("progress")).toHaveCount(0);
  await expect(page.locator("#services").getByRole("button", { name: "Resume" })).toBeVisible();
});

test.describe("reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("nothing advances by itself", async ({ page }) => {
    await page.goto("/en");
    await page.locator("#services").scrollIntoViewIfNeeded();

    await expect(page.getByTestId("progress")).toHaveCount(0);
    await expect(page.locator("#services").getByRole("button", { name: "Pause" })).toHaveCount(0);
  });
});
