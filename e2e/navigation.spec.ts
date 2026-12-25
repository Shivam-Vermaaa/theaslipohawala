import { expect, type Page, test } from "@playwright/test";

/** Next.js keeps earlier pages mounted but hidden, so ids must be unique across all of them. */
const repeatedIds = (page: Page) =>
  page.evaluate(() => {
    const ids = [...document.querySelectorAll("[id]")].map((element) => element.id);
    return ids.filter((id, index) => ids.indexOf(id) !== index);
  });

const headerHeight = (page: Page) =>
  page.getByRole("banner").evaluate((header) => header.getBoundingClientRect().bottom);

test("moving between pages keeps ids unique and starts at the top", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");

  for (const [name, path] of [
    ["Park Location", "/visit-us"],
    ["Combos & Offers", "/offers"],
    ["3D Menu", "/menu"],
    ["Fitness Fuel", "/fitness-fuel"],
  ] as const) {
    await footer.getByRole("link", { name }).click();
    await expect(page).toHaveURL(path);
    await expect(page.locator("h1:visible")).toHaveCount(1);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    expect(await repeatedIds(page), path).toEqual([]);
  }
});

test("jump links from another page land just below the header", async ({ page }) => {
  await page.goto("/visit-us");
  await page.getByRole("link", { name: "Order on WhatsApp" }).filter({ visible: true }).click();

  await expect(page).toHaveURL("/#pre-order");
  const form = page.getByRole("form", { name: "Pre-Order" });
  await expect(form).toBeInViewport();
  await expect
    .poll(async () => {
      const top = await form.evaluate((element) => element.getBoundingClientRect().top);
      return Math.abs(top - (await headerHeight(page)));
    })
    .toBeLessThan(4);
});

test("the menu view is remembered, and the fitness page opens in Fitness Mode", async ({
  page,
}) => {
  await page.goto("/menu");
  const footer = page.getByRole("contentinfo");
  const heading = page.locator("h1:visible");
  await expect(heading).toHaveText("Asli Indori Swad, Live Tadka.");

  await footer.getByRole("link", { name: "Fitness Fuel" }).click();
  await expect(heading).toHaveText("Post-Workout Fuel, Not Junk.");

  await footer.getByRole("link", { name: "3D Menu" }).click();
  await expect(heading).toHaveText("Asli Indori Swad, Live Tadka.");
});
