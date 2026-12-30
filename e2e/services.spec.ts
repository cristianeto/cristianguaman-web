import { expect, test } from "@playwright/test";

const NAMES = ["IA aplicada", "Tu web", "Sistemas"];

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the AI line, the four skills and the four steps are readable", async ({ page }) => {
    await page.goto("/es");

    await expect(page.getByText("+ IA aplicada: asistentes")).toBeVisible();
    for (const text of ["IA dentro del producto", "APIs y bases de datos"]) {
      await expect(page.getByText(text)).toBeVisible();
    }
    await expect(page.locator("#process li")).toHaveCount(4);
  });
});

test("services keep their order and names, with one open at a time", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("audience", "client"));
  await page.goto("/es");
  const buttons = page.locator("#services h3 button:visible");
  await expect(buttons).toHaveText(NAMES.map((name, i) => `0${i + 1}${name}`));
  for (const button of await buttons.all()) await expect(button).toBeVisible();

  const systems = page.getByRole("button", { name: /Sistemas/ });
  await systems.focus();
  await expect(systems).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator('#services [aria-expanded="true"]:visible')).toHaveCount(1);
  await expect(page.getByText("Sistemas a tu medida")).toBeVisible();
});

test("the panels take turns and can be paused", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("audience", "client"));
  await page.goto("/en");
  await page.locator("#services").scrollIntoViewIfNeeded();
  await page.mouse.move(2, 2);

  const presence = page.getByRole("button", { name: /Your website/ });
  await expect(presence).toHaveAttribute("aria-expanded", "true", { timeout: 9000 });
  await page
    .locator('#services [data-for="client"]')
    .getByRole("button", { name: "Pause" })
    .click();
  await expect(page.getByTestId("progress")).toHaveCount(0);
  await expect(
    page.locator('#services [data-for="client"]').getByRole("button", { name: "Resume" }),
  ).toBeVisible();
});

test.describe("reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("nothing advances by itself", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("audience", "client"));
    await page.goto("/en");
    await page.locator("#services").scrollIntoViewIfNeeded();

    await expect(page.getByTestId("progress")).toHaveCount(0);
    await expect(
      page.locator('#services [data-for="client"]').getByRole("button", { name: "Pause" }),
    ).toHaveCount(0);
  });
});
