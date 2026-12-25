import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Fitness Mode changes the heading and every card", async ({ page }) => {
  const header = page.getByRole("banner");
  await header.getByRole("radio", { name: "Fitness Mode" }).check({ force: true });

  await expect(page.getByRole("heading", { name: "Post-Workout Fuel, Not Junk." })).toBeVisible();
  await expect(page.getByRole("button", { name: /show the taste view/ })).toHaveCount(5);
});

test("a card flips by keyboard and hides the other side", async ({ page }) => {
  const card = page.getByRole("article").filter({ hasText: "Kadhi Poha" });
  await card.getByRole("button", { name: /show the fitness view/ }).focus();
  await page.keyboard.press("Enter");

  await expect(card.getByRole("button", { name: /show the taste view/ })).toBeFocused();
  await expect(card.getByRole("link", { name: "Pre-Order on WhatsApp" })).toBeVisible();
});

test("filters narrow the menu", async ({ page }) => {
  await page.getByRole("button", { name: "Gravy Specials" }).click();
  await expect(page.getByRole("article")).toHaveCount(2);

  await page.getByRole("button", { name: "Combos" }).click();
  await expect(page.getByRole("article")).toHaveCount(0);
});

test("the form explains mistakes, then thanks the visitor without sending anything", async ({
  page,
}) => {
  await page.waitForLoadState("networkidle");
  const form = page.getByRole("form", { name: "Pre-Order" });
  const submit = form.getByRole("button", { name: "Pre-Order" });

  // The first click must register even though leaving the field shows a message.
  await form.getByLabel("Mobile number").fill("98765");
  await submit.click();

  const summary = form.getByRole("alert");
  await expect(summary).toBeFocused();
  await expect(summary).toContainText("Please check 2 fields");
  await expect(form.getByLabel("Mobile number")).toHaveAttribute("aria-invalid", "true");

  const requests: string[] = [];
  page.on("request", (request) => {
    if (!/\/_next\/|\.webp|\.png/.test(request.url())) requests.push(request.url());
  });

  await form.getByLabel("Your name").fill("Test Visitor");
  await form.getByLabel("Mobile number").fill("98765 43210");
  await submit.click();

  await expect(page.getByRole("heading", { name: "Thank you!" })).toBeFocused();
  await expect(page.getByText("nothing has been sent or charged")).toBeVisible();
  expect(requests).toEqual([]);
  expect(page.url()).not.toContain("98765");
});

test("only one answer is open at a time", async ({ page }) => {
  await page.getByText("Is everything pure veg?").click();
  await expect(page.getByText("All 5 dishes on the menu are vegetarian.")).toBeVisible();
  await expect(page.locator("details[open]")).toHaveCount(1);
});

test("the menu button opens a dialog that Escape closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Phones only");
  await page.getByRole("button", { name: "Open menu" }).click();
  const dialog = page.getByRole("dialog", { name: "Menu" });
  await expect(dialog).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});

test("using the header does not move the page", async ({ page }) => {
  await page.evaluate(() => window.scrollTo(0, 2000));
  const before = await page.evaluate(() => window.scrollY);
  await page.getByRole("banner").getByRole("link").first().focus();
  expect(await page.evaluate(() => window.scrollY)).toBe(before);
});
