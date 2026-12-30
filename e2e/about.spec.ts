import { expect, type Page, test } from "@playwright/test";

/** With reduced motion the labels stay still, so the pointer can aim at them. */
async function asRecruiter(page: Page) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => localStorage.setItem("audience", "recruiter"));
}

const card = (page: Page, id: string) => page.locator(`#job-${id}`);

test("a client reads the introduction and no timeline", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("audience", "client"));
  await page.goto("/es");
  const about = page.locator("#about");

  await expect(about.getByText("Soy Cristian, de Ecuador")).toBeVisible();
  await expect(about.getByRole("link", { name: "LinkedIn" })).toBeVisible();
  await expect(about.getByRole("button", { name: /SEIBE/ })).toBeHidden();
});

test("a recruiter opens a job with the mouse and the keyboard", async ({ page }) => {
  await asRecruiter(page);
  await page.goto("/es");
  const label = page.getByRole("button", { name: /SEIBE/ });

  await expect(card(page, "seibe")).toBeHidden();
  await label.scrollIntoViewIfNeeded();
  const box = (await label.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await expect(card(page, "seibe")).toBeVisible();
  await page.mouse.move(2, 2);
  await expect(card(page, "seibe")).toBeHidden();

  await page.getByRole("button", { name: /ESPOCH/ }).focus();
  await page.keyboard.press("Tab");
  await expect(card(page, "cne")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(card(page, "cne")).toBeHidden();
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 375, height: 780 }, hasTouch: true, isMobile: true });

  test("a tap opens a job and a tap outside closes it", async ({ page }) => {
    await asRecruiter(page);
    await page.goto("/en");

    await page.getByRole("button", { name: /Freelance/ }).tap();
    await expect(card(page, "freelance")).toBeVisible();
    await page.locator("#about h2").tap();
    await expect(card(page, "freelance")).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  });
});
