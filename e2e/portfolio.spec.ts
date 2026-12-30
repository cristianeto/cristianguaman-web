import { expect, test } from "@playwright/test";

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("every project is readable", async ({ page }) => {
    await page.goto("/es");

    for (const text of [
      "Las clínicas agendan",
      "Saber en tiempo real",
      "universidad ecuatoriana",
    ]) {
      await expect(page.getByText(text)).toBeVisible();
    }
  });
});

test("the section is called Portfolio and shows one detail at a time", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("audience", "client"));
  await page.goto("/en");
  await expect(page.locator("#work h2")).toHaveText("Portfolio");
  await page.locator("#work").scrollIntoViewIfNeeded();

  const localfino = page.getByRole("button", { name: "Localfino" });
  await localfino.focus();

  await expect(localfino).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("Booking is online")).toBeVisible();
  await expect(page.getByText("Appointments written down")).toBeHidden();
  await expect(page.locator('[data-card][data-front="true"]')).toContainText("Localfino");
});

test("the ring turns by itself until it is paused", async ({ page }) => {
  await page.goto("/en");
  await page.locator("#work").scrollIntoViewIfNeeded();
  await page.mouse.move(2, 2);
  const first = page.locator("[data-card]").first();
  const where = () => first.getAttribute("style");

  const start = await where();
  await expect.poll(where).not.toBe(start);
  await page.locator("#work").getByRole("button", { name: "Pause" }).click();
  await page.mouse.move(2, 2);
  await page.locator("#work").getByRole("button", { name: "Resume" }).blur();
  const stopped = await where();
  await page.waitForTimeout(500);
  expect(await where()).toBe(stopped);
});

test("it stops under the mouse and goes on when the mouse leaves", async ({ page }) => {
  await page.goto("/en");
  await page.locator("#work").scrollIntoViewIfNeeded();
  const where = () => page.locator("[data-card]").first().getAttribute("style");
  const still = async () => {
    const before = await where();
    await page.waitForTimeout(400);
    return before === (await where());
  };

  await page.locator("#work").getByRole("button", { name: "Localfino" }).click();
  await page.waitForTimeout(1000);
  expect(await still()).toBe(true);

  await page.mouse.move(2, 2);
  expect(await still()).toBe(false);
});

test("Citiomed shows its screenshot and only the two authorised sites are linked", async ({
  page,
}) => {
  await page.goto("/en");

  const shot = page.locator("#work img");
  await expect(shot).toHaveCount(1);
  await expect
    .poll(() => shot.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);
  const links = await page
    .locator("#work a")
    .evaluateAll((all) => all.map((link) => link.getAttribute("href")));
  expect(links).toEqual(["https://citiomed.com", "https://localfino.com"]);
});

test.describe("reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("the ring does not turn by itself", async ({ page }) => {
    await page.goto("/en");
    await page.locator("#work").scrollIntoViewIfNeeded();
    const first = page.locator("[data-card]").first();
    const start = await first.getAttribute("style");
    await page.waitForTimeout(500);

    expect(await first.getAttribute("style")).toBe(start);
    await expect(page.locator("#work").getByRole("button", { name: "Pause" })).toHaveCount(0);
  });
});
