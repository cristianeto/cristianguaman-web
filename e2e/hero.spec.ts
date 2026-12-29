import { expect, test } from "@playwright/test";

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("name, role and lead are all readable", async ({ page }) => {
    await page.goto("/es");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      /Cristian\s*Guamán\s*Ingeniero de Software/,
    );
    await expect(page.getByText("software que funciona")).toBeVisible();
  });
});

test("the terminal types for sighted visitors and gives screen readers the whole text", async ({
  page,
}) => {
  await page.goto("/en");
  const terminal = page.getByTestId("terminal");

  await expect(terminal).toContainText("--help-with");
  await expect(terminal.getByText("clean, fast code you can maintain")).toBeHidden();
  await expect(page.locator(".sr-only").filter({ hasText: "--delivers" })).toContainText(
    "clean, fast code you can maintain",
  );
});

test.describe("reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("the terminal is already written and the portrait is still", async ({ page }) => {
    await page.goto("/en");

    for (const command of ["--help-with", "--when-to-call", "--delivers"]) {
      await expect(page.getByTestId("terminal").getByText(command)).toBeVisible();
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
