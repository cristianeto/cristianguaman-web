import { expect, test } from "@playwright/test";

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("every project is readable", async ({ page }) => {
    await page.goto("/es");

    for (const text of ["Las clínicas agendan", "protocolo Teltonika", "universidad ecuatoriana"]) {
      await expect(page.getByText(text)).toBeVisible();
    }
  });
});

test("one project is open at a time, chosen with the keyboard", async ({ page }) => {
  await page.goto("/en");
  const citiomed = page.getByRole("button", { name: /Citiomed/ });
  const localfino = page.getByRole("button", { name: /Localfino/ });
  await expect(citiomed).toHaveAttribute("aria-expanded", "true");

  await localfino.focus();
  await page.keyboard.press("Enter");

  await expect(localfino).toHaveAttribute("aria-expanded", "true");
  await expect(citiomed).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByText("a calendar per stylist")).toBeVisible();
  await expect(page.getByText("Clinics book")).toBeHidden();
});

test("only the two authorised sites are linked", async ({ page }) => {
  await page.goto("/en");

  const links = await page
    .locator("#work a")
    .evaluateAll((all) => all.map((link) => link.getAttribute("href")));
  expect(links).toEqual(["https://citiomed.com", "https://localfino.com"]);
});

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`the figure follows the section and the project (${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/en");
    const canvas = page.getByTestId("particles");
    await expect(canvas).toHaveAttribute("data-figure", "person");

    await page.locator("#work h2").evaluate((h2) => h2.scrollIntoView({ behavior: "instant" }));
    await expect(canvas).toHaveAttribute("data-figure", "calendar");

    await page.getByRole("button", { name: /Vehicle tracking/ }).click();
    await expect(canvas).toHaveAttribute("data-figure", "pin");

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(canvas).toHaveAttribute("data-figure", "person");
  });
}
