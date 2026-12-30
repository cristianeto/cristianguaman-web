import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the recruiter version is the one shown, with every job readable", async ({ page }) => {
    await page.goto("/es");

    await expect(page.getByText("Más de 8 años construyendo")).toBeVisible();
    await expect(page.getByText("software que funciona")).toBeHidden();
    await expect(page.getByText("APIs y bases de datos")).toBeVisible();
    await expect(page.getByText("IA que te ahorra trabajo")).toBeHidden();
    await expect(page.locator("#job-seibe")).toBeVisible();
    await expect(page.locator("#job-hitss")).toBeVisible();
  });
});

test("choosing client changes the page and is remembered", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("#services h3 button:visible")).toHaveCount(4);
  await expect(page.getByText("Clinics book and remind")).toBeVisible();

  await page.getByRole("button", { name: "I'm a client" }).click();

  await expect(page.getByText("Over 8 years building")).toBeHidden();
  await expect(page.locator("#services h3 button:visible")).toHaveCount(3);
  await expect(page.getByText("Appointments written down")).toBeVisible();
  await expect(page.getByText("Clinics book and remind")).toBeHidden();

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-audience", "client");
  await page.getByRole("link", { name: "Español" }).click();
  await expect(page).toHaveURL(/\/es$/);
  await expect(page.getByText("software que funciona")).toBeVisible();
  await expect(page.getByRole("button", { name: "Soy cliente" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

for (const theme of ["dark", "light"]) {
  test(`the client version has no accessibility violations in ${theme}`, async ({ page }) => {
    await page.addInitScript((value) => {
      localStorage.setItem("theme", value);
      localStorage.setItem("audience", "client");
    }, theme);
    await page.goto("/es");

    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}

test("the header offers the switch only when the one in the page is out of sight", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 800 });
  await page.goto("/es");
  const inHeader = page.locator("header [data-audience-switch]");
  await expect(inHeader).toBeHidden();

  await expect(async () => {
    await page.evaluate(() => document.getElementById("about")!.scrollIntoView());
    await expect(inHeader).toBeVisible({ timeout: 500 });
  }).toPass();

  await inHeader.getByRole("button", { name: "Cliente" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-audience", "client");
});
