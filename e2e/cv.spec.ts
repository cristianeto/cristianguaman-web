import { expect, test } from "@playwright/test";

for (const [locale, label] of [
  ["es", "Descargar CV"],
  ["en", "Download CV"],
] as const) {
  test(`a recruiter downloads the CV in ${locale}`, async ({ page }) => {
    await page.goto(`/${locale}`);
    const download = page.waitForEvent("download");
    await page.getByRole("link", { name: label }).click();

    expect((await download).suggestedFilename()).toBe(`cristian-guaman-cv-${locale}.pdf`);
  });
}

test("a client is not offered the CV", async ({ page }) => {
  await page.goto("/es");
  await page
    .locator("section [data-audience-switch]")
    .getByRole("button", { name: /cliente/i })
    .click();

  await expect(page.getByRole("link", { name: "Descargar CV" })).toBeHidden();
});
