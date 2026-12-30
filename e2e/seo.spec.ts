import { expect, test } from "@playwright/test";

const SITE = "https://cristianguaman.dev";

test("search engines get the sitemap, robots, canonical address and languages", async ({
  page,
  request,
}) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const locale of ["es", "en"]) expect(sitemap).toContain(`<loc>${SITE}/${locale}</loc>`);

  await page.goto("/es");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${SITE}/es`);
  await expect(page.locator('link[hreflang="en"]')).toHaveAttribute("href", `${SITE}/en`);
});

test("only the official address can be indexed", async ({ request }) => {
  const elsewhere = await request.get("/es");
  expect(elsewhere.headers()["x-robots-tag"]).toBe("noindex");

  const official = await request.get("/es", { headers: { host: new URL(SITE).host } });
  expect(official.status()).toBe(200);
  expect(official.headers()["x-robots-tag"]).toBeUndefined();
});

test("the old address sends visitors to the same page of the domain", async ({ request }) => {
  const headers = { host: "web.cristianguaman.workers.dev" };
  for (const path of ["/es/privacy?from=cv", "//example.com/x"]) {
    const moved = await request.get(`http://localhost:3100${path}`, { headers, maxRedirects: 0 });
    const target = new URL(moved.headers()["location"]!, SITE);
    expect(target.host).toBe(new URL(SITE).host);
    if (path.startsWith("/es")) {
      expect(moved.status()).toBe(301);
      expect(target.pathname + target.search).toBe(path);
    }
  }
});

test("each language has its own preview to share", async ({ page, request }) => {
  for (const locale of ["es", "en"]) {
    await page.goto(`/${locale}`);
    const content = (property: string) =>
      page.locator(`meta[property="${property}"]`).getAttribute("content");

    expect(await content("og:title")).toContain("Cristian Guamán");
    expect(await content("og:description")).toContain(".NET Core");
    expect(await content("og:url")).toBe(`${SITE}/${locale}`);
    expect(await content("og:image")).toBe(`${SITE}/og/${locale}.png`);

    const image = await request.get(`/og/${locale}.png`);
    expect(image.headers()["content-type"]).toBe("image/png");
  }
});

test("the page says who it belongs to, without a phone number", async ({ page }) => {
  await page.goto("/en");
  const text = await page.locator('script[type="application/ld+json"]').textContent();

  expect(JSON.parse(text!)).toMatchObject({
    "@type": "Person",
    name: "Cristian Guamán",
    jobTitle: "Software Engineer",
    sameAs: [expect.stringContaining("github.com"), expect.stringContaining("linkedin.com")],
  });
  expect(text).not.toContain("telephone");
});
