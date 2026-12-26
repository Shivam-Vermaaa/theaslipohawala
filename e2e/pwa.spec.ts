import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

/** Stands in for the browser: real install events need a visitor who has used the site for a while. */
const offerInstall = (page: Page) =>
  page.evaluate(() => {
    const event = new Event("beforeinstallprompt", { cancelable: true });
    const prompt = async () => document.body.setAttribute("data-prompted", "");
    window.dispatchEvent(Object.assign(event, { prompt }));
    return event.defaultPrevented;
  });

const card = (page: Page) => page.getByRole("region", { name: "Install our app" });

test("the manifest is linked and its icons have the stated size", async ({ page }) => {
  await page.goto("/");
  const href = await page.locator('link[rel="manifest"]').getAttribute("href");
  const manifest = await (await page.request.get(href ?? "")).json();
  expect(manifest).toMatchObject({ name: "The Asli Poha Wala", start_url: "/" });
  expect(manifest.icons).toHaveLength(3);

  for (const { src, sizes } of manifest.icons) {
    const size = await page.evaluate(async (url) => {
      const image = new Image();
      image.src = url;
      await image.decode();
      return `${image.naturalWidth}x${image.naturalHeight}`;
    }, src);
    expect(size, src).toBe(sizes);
  }
});

test("the install card opens the browser's prompt, then stays away", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(card(page)).toBeHidden();
  expect(await offerInstall(page)).toBe(true);
  await expect(card(page)).toBeInViewport({ ratio: 1 });

  const { violations } = await new AxeBuilder({ page })
    .include('[aria-labelledby="install-title"]')
    .analyze();
  expect(violations).toEqual([]);

  await card(page).getByRole("button", { name: "Install" }).click();
  await expect(page.locator("body")).toHaveAttribute("data-prompted", "");
  await expect(card(page)).toBeHidden();

  await page.reload({ waitUntil: "networkidle" });
  await offerInstall(page);
  await expect(card(page)).toBeHidden();
});

test("the card goes away when the site is installed from the browser's menu", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await offerInstall(page);
  await expect(card(page)).toBeVisible();
  await page.evaluate(() => window.dispatchEvent(new Event("appinstalled")));
  await expect(card(page)).toBeHidden();
});

test.describe("on an iPhone", () => {
  test.use({
    userAgent:
      "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1",
  });

  test("the card explains the steps, because there is no prompt", async ({ page }) => {
    await page.clock.install();
    await page.goto("/", { waitUntil: "networkidle" });
    await page.clock.runFor(15_000);
    await expect(card(page)).toBeHidden();
    await page.clock.runFor(15_000);
    await expect(card(page)).toContainText("Add to Home Screen");
    await card(page).getByRole("button", { name: "Got it" }).click();
    await expect(card(page)).toBeHidden();
  });
});

test.describe("without internet", () => {
  test.use({ serviceWorkers: "allow" });

  test("a page that can't load explains why, and works again later", async ({ page, context }) => {
    await page.goto("/");
    await page.evaluate(() => navigator.serviceWorker.ready);

    await context.setOffline(true);
    await page.goto("/menu");
    await expect(page.getByRole("heading", { name: "You are offline" })).toBeVisible();

    await context.setOffline(false);
    await page.getByRole("button", { name: "Try again" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Asli Indori Swad, Live Tadka.",
    );
  });
});
