import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("on a phone", () => {
  test.use({ viewport: { width: 375, height: 700 }, hasTouch: true });

  test("the menu takes the visitor to a section and closes", async ({ page }) => {
    await page.goto("/es");
    await page.getByRole("button", { name: "Menú" }).click();
    const menu = page.getByRole("dialog");

    await menu.getByRole("link", { name: "Sobre mí" }).click();

    await expect(menu).toBeHidden();
    await expect(page.getByRole("heading", { name: "Quién está detrás" })).toBeInViewport();
    await page.getByRole("button", { name: "Menú" }).click();
    await expect(menu.getByRole("link", { name: "Sobre mí" })).toHaveAttribute(
      "aria-current",
      "location",
    );
  });

  test("it changes the audience, passes axe and closes with Escape", async ({ page }) => {
    // Without motion, so axe never reads a colour half way through its change.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/en");
    const button = page.getByRole("button", { name: "Menu" });
    await button.click();
    const menu = page.getByRole("dialog");

    await menu.getByRole("button", { name: "I'm a client" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-audience", "client");
    // Wait for the panel: a half transparent text fails the contrast check too.
    await expect(menu).toHaveCSS("opacity", "1");
    expect(
      (await new AxeBuilder({ page }).include('[role="dialog"]').analyze()).violations,
    ).toEqual([]);

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(button).toBeFocused();
  });
});

test("a wide screen underlines the section being read and has no menu", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 800 });
  await page.goto("/es");
  await expect(page.getByRole("button", { name: "Menú" })).toBeHidden();

  const link = page.locator("header").getByRole("link", { name: "Cómo trabajo" });
  await link.click();

  await expect(link).toHaveAttribute("aria-current", "location");
});

test("the keyboard can skip the header", async ({ page }) => {
  await page.goto("/es");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#content$/);
  await page.keyboard.press("Tab");

  expect(await page.evaluate(() => !!document.activeElement?.closest("main"))).toBe(true);
});

for (const [who, label] of [
  ["recruiter", "Qué sé hacer"],
  ["client", "Cómo te ayudo"],
]) {
  test(`the menu says what the ${who} section says`, async ({ page }) => {
    await page.addInitScript((value) => localStorage.setItem("audience", value), who);
    await page.setViewportSize({ width: 1440, height: 800 });
    await page.goto("/es");

    await page.locator("header").getByRole("link", { name: label }).click();

    await expect(
      page.locator("#services").getByText(new RegExp(`^${label}$`, "i")),
    ).toBeInViewport();
  });
}
