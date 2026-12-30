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
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Cristian Guamán, home" })).toBeFocused();
  for (const name of ["Portfolio", "What I do", "How I work", "About"]) {
    await page.keyboard.press("Tab");
    await expect(page.getByRole("navigation").getByRole("link", { name })).toBeFocused();
  }
  for (const name of ["Recruiter", "Client"]) {
    await page.keyboard.press("Tab");
    await expect(page.getByRole("button", { name, exact: true })).toBeFocused();
  }
  for (const name of ["Español", "English"]) {
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name })).toBeFocused();
  }
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Switch theme" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveClass(/\blight\b/);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Let's talk" })).toBeFocused();
  // The projects and services come between the header and the footer.
  // Then the audience buttons of the hero.
  for (const name of ["I'm recruiting", "I'm a client"]) {
    await page.keyboard.press("Tab");
    await expect(page.getByRole("button", { name })).toBeFocused();
  }
  await page.keyboard.press("Tab");
  await expect(page.locator("#work").getByRole("button", { name: "Pause" })).toBeFocused();
  await page.locator("#contact").getByRole("button", { name: "send" }).focus();
  await page.keyboard.press("Tab");
  await expect(page.locator("footer").getByRole("link", { name: "GitHub" })).toBeFocused();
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

test("the header button reaches the contact form, below the header", async ({ page }) => {
  await page.goto("/es");
  await page.getByRole("link", { name: "Hablemos" }).click();

  const heading = page.getByRole("heading", { name: "¿Buscas un desarrollador?" });
  await expect(heading).toBeInViewport();
  const header = (await page.locator("header").boundingBox())!;
  await expect
    .poll(async () => (await heading.boundingBox())!.y)
    .toBeGreaterThan(header.height - 1);
});
