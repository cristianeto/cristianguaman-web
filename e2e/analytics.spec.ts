import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const SITE = "https://cristianguaman.dev";

// Unlike the other tests, these arrive without having answered.
test.use({ storageState: { cookies: [], origins: [] } });

/** Records what would go to Google, without letting it go. */
async function watchGoogle(page: Page) {
  const requests: string[] = [];
  await page.route(/google(tagmanager|-analytics)\.com/, (route) => {
    requests.push(route.request().url());
    return route.fulfill({ body: "", contentType: "text/javascript" });
  });
  return requests;
}

/** The official address, answered by the local build. */
async function serveOfficialAddress(page: Page, local: string) {
  await page.route(`${SITE}/**`, async (route) => {
    // A request still in the air when the test ends is not a failure.
    const response = await route.fetch({ url: route.request().url().replace(SITE, local) });
    await route.fulfill({ response });
  });
}

test.afterEach(({ page }) => page.unrouteAll({ behavior: "ignoreErrors" }));

const banner = (page: Page) => page.getByRole("region", { name: "Analítica" });
const events = (page: Page) =>
  page.evaluate(() =>
    JSON.stringify((window as unknown as { dataLayer?: IArguments[] }).dataLayer ?? []),
  );

test("nothing goes to Google before an answer, or after rejecting", async ({ page }) => {
  const requests = await watchGoogle(page);
  await serveOfficialAddress(page, "http://localhost:3100");
  await page.goto(`${SITE}/es`);

  await expect(banner(page)).toBeVisible();
  await banner(page).getByRole("button", { name: "Rechazar" }).click();
  await page.reload();
  await page.locator("header").getByRole("link", { name: "Hablemos" }).click();

  await expect(banner(page)).toBeHidden();
  expect(requests).toEqual([]);
});

test("accepting measures the actions, and the answer can be taken back", async ({ page }) => {
  const requests = await watchGoogle(page);
  await serveOfficialAddress(page, "http://localhost:3100");
  await page.goto(`${SITE}/es`);
  await banner(page).getByRole("button", { name: "Aceptar" }).click();

  await expect.poll(() => requests.length).toBe(1);
  await page.locator("header").getByRole("link", { name: "Hablemos" }).click();
  await page.locator("#contact").getByRole("link", { name: "cristian.guaman@icloud.com" }).click();
  const sent = await events(page);
  expect(sent).toContain('"talk"');
  expect(sent).toContain('"value_name":"email"');
  expect(sent).not.toContain("@");

  await page.locator("footer").getByRole("button", { name: "Cookies" }).click();
  await banner(page).getByRole("button", { name: "Rechazar" }).click();
  const disabled = await page.evaluate(
    () => (window as unknown as Record<string, boolean>)["ga-disable-G-TEST"],
  );
  expect(disabled).toBe(true);
});

test("rejecting in one tab stops the measuring in the others", async ({ context, page }) => {
  await watchGoogle(page);
  await serveOfficialAddress(page, "http://localhost:3100");
  await page.goto(`${SITE}/es`);
  await banner(page).getByRole("button", { name: "Aceptar" }).click();

  const other = await context.newPage();
  await serveOfficialAddress(other, "http://localhost:3100");
  await watchGoogle(other);
  await other.goto(`${SITE}/es`);
  await other.locator("footer").getByRole("button", { name: "Cookies" }).click();
  await banner(other).getByRole("button", { name: "Rechazar" }).click();

  await expect
    .poll(() =>
      page.evaluate(() => (window as unknown as Record<string, boolean>)["ga-disable-G-TEST"]),
    )
    .toBe(true);
  await other.unrouteAll({ behavior: "ignoreErrors" });
});

test("accepting anywhere else measures nothing", async ({ page }) => {
  const requests = await watchGoogle(page);
  await page.goto("/es");
  await banner(page).getByRole("button", { name: "Aceptar" }).click();
  await page.reload();
  await expect(banner(page)).toBeHidden();
  expect(requests).toEqual([]);
});

// On a phone the card covers them until it is answered: a choice made on purpose.
for (const [width, height] of [
  [768, 1024],
  [1440, 800],
]) {
  test(`the question leaves the hero buttons usable at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    // Where the buttons stay: while the hero is still rising they pass behind the card.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/es");

    const card = (await banner(page).boundingBox())!;
    for (const name of ["Soy reclutador", "Soy cliente"]) {
      const button = (await page.locator("main").getByRole("button", { name }).boundingBox())!;
      const apart =
        button.x + button.width <= card.x ||
        card.x + card.width <= button.x ||
        button.y + button.height <= card.y ||
        card.y + card.height <= button.y;
      expect(apart, name).toBe(true);
    }
  });
}

test("on a narrow phone the question fits at the bottom", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/es");

  const card = (await banner(page).boundingBox())!;
  expect(card.height).toBeLessThan(200);
  expect(card.y + card.height).toBeLessThanOrEqual(568);
});

test("the question uses the colours of the other theme", async ({ page }) => {
  await page.goto("/es");
  await expect(banner(page)).toHaveCSS("background-color", "rgb(244, 246, 238)");
  await page.getByRole("button", { name: "Cambiar tema" }).click();
  await expect(banner(page)).toHaveCSS("background-color", "rgb(7, 9, 10)");
});

test("the question and the privacy page are accessible in both themes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/es");
  await banner(page).getByRole("link", { name: "Privacidad" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Privacidad" })).toBeVisible();

  for (const theme of ["dark", "light"]) {
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations, theme).toEqual([]);
    await page.getByRole("button", { name: "Cambiar tema" }).click();
  }
  await page.getByRole("link", { name: "English" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Privacy" })).toBeVisible();
});
