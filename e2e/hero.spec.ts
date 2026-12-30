import { expect, test } from "@playwright/test";

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("name, role and lead are all readable", async ({ page }) => {
    await page.goto("/es");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      /Cristian\s*Guamán\s*Ingeniero de Software/,
    );
    await expect(page.getByText("Más de 8 años construyendo")).toBeVisible();
  });
});

test("the terminal types for sighted visitors and gives screen readers the whole text", async ({
  page,
}) => {
  await page.goto("/en");
  const terminal = page.getByTestId("terminal").first();

  await expect(terminal).toContainText("--help-with");
  await expect(terminal.getByText("clean, fast code you can maintain")).toBeHidden();
  await expect(page.locator(".sr-only").filter({ hasText: "--delivers" }).first()).toContainText(
    "clean, fast code you can maintain",
  );
});

test.describe("reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("the terminal is already written and the portrait is still", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("audience", "client"));
    await page.goto("/en");

    for (const command of ["--help-with", "--when-to-call", "--delivers"]) {
      await expect(page.getByTestId("terminal").first().getByText(command)).toBeVisible();
    }
    await expect(page.getByTestId("particles")).toHaveAttribute("data-state", "still");
  });
});

test("the portrait stops when it is out of view", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 300 });
  await page.goto("/en");
  const canvas = page.getByTestId("particles");
  await expect(canvas).toHaveAttribute("data-state", "running");

  // Pushes the portrait out of the screen, as later sections will.
  await page.evaluate(() => {
    document.body.style.paddingBottom = "3000px";
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
  });
  await expect(canvas).toHaveAttribute("data-state", "paused");
});

test.describe("touch", () => {
  test.use({ viewport: { width: 375, height: 740 }, hasTouch: true, isMobile: true });

  test("holding the portrait moves the lens; swiping still scrolls", async ({ page }) => {
    await page.goto("/en");
    const canvas = page.getByTestId("particles");
    await expect(canvas).toHaveAttribute("data-state", "running");
    const session = await page.context().newCDPSession(page);
    const touch = (type: "touchStart" | "touchMove" | "touchEnd", y?: number) =>
      session.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: y === undefined ? [] : [{ x: 187, y }],
      });
    const scrollY = () => page.evaluate(() => window.scrollY);
    const selection = () => page.evaluate(() => document.documentElement.style.userSelect);

    await touch("touchStart", 260);
    await expect(canvas).toHaveAttribute("data-lens", "on");
    expect(await selection()).toBe("none");
    for (const y of [220, 180, 140]) await touch("touchMove", y);
    expect(await scrollY()).toBe(0);
    await touch("touchEnd");
    await expect(canvas).toHaveAttribute("data-lens", "off");
    expect(await selection()).toBe("");

    await touch("touchStart", 260);
    for (const y of [220, 180, 140, 100]) await touch("touchMove", y);
    await touch("touchEnd");
    await expect.poll(scrollY).toBeGreaterThan(0);
    await expect(canvas).toHaveAttribute("data-lens", "off");
  });
});
