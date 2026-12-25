import { expect, test } from "@playwright/test";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://theaslipohawala.in";
const routes = ["/", "/menu", "/fitness-fuel", "/offers", "/visit-us"];

test("robots.txt lets every bot in and names the live sitemap", async ({ request }) => {
  const text = await (await request.get("/robots.txt")).text();
  for (const bot of ["*", "Googlebot", "Bingbot", "OAI-SearchBot", "Claude-SearchBot"]) {
    expect(text).toContain(`User-Agent: ${bot}\n`);
  }
  expect(text).not.toContain("Disallow: /");
  expect(text).toContain(`Sitemap: ${SITE}/sitemap.xml`);
});

test("the sitemap lists every page, and each address and photo works", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const pages = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);
  const photos = [...xml.matchAll(/<image:loc>(.*?)<\/image:loc>/g)].map(([, url]) => url);

  expect(pages).toEqual(routes.map((route) => `${SITE}${route}`));
  expect(photos).toHaveLength(5);
  for (const url of [...pages, ...photos]) {
    expect((await request.get(url.replace(SITE, ""))).status(), url).toBe(200);
  }
});

test("llms.txt describes the shop in plain text", async ({ request }) => {
  const response = await request.get("/llms.txt");
  expect(response.headers()["content-type"]).toContain("text/plain");
  const text = await response.text();
  expect(text).toContain("# The Asli Poha Wala");
  expect(text).toContain("Shuddh Desi Ghee Indori Poha, ₹30");
});

test("search engines get their own title, description and address for each page", async ({
  request,
}) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const route of routes) {
    const html = await (await request.get(route)).text();
    expect(html, route).not.toContain("localhost");
    expect(html, route).not.toContain('content="noindex');

    const canonical = html.match(/<link rel="canonical" href="(.*?)"/)?.[1];
    expect(canonical?.replace(/\/$/, ""), route).toBe(`${SITE}${route}`.replace(/\/$/, ""));

    titles.add(html.match(/<title>(.*?)<\/title>/)?.[1] ?? "");
    descriptions.add(html.match(/<meta name="description" content="(.*?)"/)?.[1] ?? "");
  }
  expect(titles.size).toBe(routes.length);
  expect(descriptions.size).toBe(routes.length);
});

test("structured data is valid JSON and names the site on the home page", async ({ page }) => {
  await page.goto("/");
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const data = blocks.map((block) => JSON.parse(block));

  expect(data.map((item) => item["@type"]).sort()).toEqual([
    "FAQPage",
    "Menu",
    "Restaurant",
    "WebSite",
  ]);
  expect(data.find((item) => item["@type"] === "WebSite")).toMatchObject({
    name: "The Asli Poha Wala",
    url: `${SITE}/`,
  });
});
