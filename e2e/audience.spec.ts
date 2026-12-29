import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the client version is the one shown", async ({ page }) => {
    await page.goto("/es");

    await expect(page.getByText("software que funciona")).toBeVisible();
    await expect(page.getByText("Más de 8 años construyendo")).toBeHidden();
    await expect(page.getByText("IA que te ahorra trabajo")).toBeVisible();
    await expect(page.getByText("APIs y bases de datos")).toBeHidden();
  });
});

test("choosing recruiter changes the page and is remembered", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("#services h3 button:visible")).toHaveCount(3);
  await expect(page.getByText("Appointments written down")).toBeVisible();

  await page.getByRole("button", { name: "I'm recruiting" }).click();

  await expect(page.getByText("Over 8 years building")).toBeVisible();
  await expect(page.locator("#services h3 button:visible")).toHaveCount(4);
  await expect(page.getByText("Clinics book and remind")).toBeVisible();
  await expect(page.getByText("Appointments written down")).toBeHidden();

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-audience", "recruiter");
  await page.getByRole("link", { name: "Español" }).click();
  await expect(page).toHaveURL(/\/es$/);
  await expect(page.getByText("Más de 8 años construyendo")).toBeVisible();
  await expect(page.getByRole("button", { name: "Soy reclutador" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

for (const theme of ["dark", "light"]) {
  test(`the recruiter version has no accessibility violations in ${theme}`, async ({ page }) => {
    await page.addInitScript((value) => {
      localStorage.setItem("theme", value);
      localStorage.setItem("audience", "recruiter");
    }, theme);
    await page.goto("/es");

    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}
