import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("errors are named, focused and accessible", async ({ page }) => {
  await page.goto("/es");
  const form = page.locator("#contact form");
  await form.getByLabel("correo").fill("ana@");
  await form.getByRole("button", { name: "enviar" }).click();

  await expect(form.getByText("Escribe tu nombre.")).toBeVisible();
  await expect(form.getByText("Revisa tu correo.")).toBeVisible();
  await expect(form.getByLabel("nombre")).toBeFocused();
  await expect(form.getByLabel("correo")).toHaveValue("ana@");
  expect((await new AxeBuilder({ page }).include("#contact").analyze()).violations).toEqual([]);
});

test("the counter goes down and changes colour", async ({ page }) => {
  await page.goto("/en");
  const message = page.locator("#contact textarea");
  const counter = page.locator("#contact [data-counter]");

  await expect(counter).toHaveText("500/500");
  await message.fill("a".repeat(400));
  await expect(counter).toHaveAttribute("data-counter", "near");
  await message.fill("a".repeat(520));
  await expect(counter).toHaveText("0/500");
  await expect(counter).toHaveAttribute("data-counter", "low");
});

// The test server has no key, so nothing is ever sent from here.
test("a failed delivery keeps the text and offers the address", async ({ page }) => {
  await page.goto("/es");
  const form = page.locator("#contact form");
  await form.getByLabel("nombre").fill("Ana");
  await form.getByLabel("correo").fill("ana@example.com");
  await form.getByLabel("mensaje").fill("Hola");
  await form.getByLabel("mensaje").press("Tab");
  await page.keyboard.press("Enter");

  await expect(form.getByText("No pude enviar tu mensaje.")).toBeVisible();
  await expect(form.getByLabel("mensaje")).toHaveValue("Hola");
  await expect(form.getByRole("link", { name: /@icloud/ })).toBeVisible();
});

test("the recruiter gets their own title and example", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("audience", "recruiter"));
  await page.goto("/es");

  await expect(page.getByRole("heading", { name: "¿Buscas un desarrollador?" })).toBeVisible();
  await expect(page.locator("#contact textarea")).toHaveAttribute("placeholder", /El puesto/);
});
