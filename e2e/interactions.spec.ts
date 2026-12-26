import { expect, test } from "@playwright/test";

const sendsEmail = Boolean(process.env.NEXT_PUBLIC_WEB3FORMS_KEY);

test.beforeEach(async ({ page }) => {
  // A test must never email a made-up order to the shop.
  await page.route("https://api.web3forms.com/**", (route) => route.abort());
  // 6 AM in Kanpur, so every pick-up time is still ahead.
  await page.clock.setFixedTime("2026-12-26T06:00:00+05:30");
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
  test.skip(sendsEmail, "Only while NEXT_PUBLIC_WEB3FORMS_KEY is empty");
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

test("the form emails the order, and says so only when that worked", async ({ page }) => {
  test.skip(!sendsEmail, "Needs a build with NEXT_PUBLIC_WEB3FORMS_KEY");
  let works = false;
  let sent = "";
  await page.route("https://api.web3forms.com/submit", (route) => {
    sent = route.request().postData() ?? "";
    return route.fulfill({ status: works ? 200 : 500, json: { success: works } });
  });

  await page.waitForLoadState("networkidle");
  const form = page.getByRole("form", { name: "Pre-Order" });
  const submit = form.getByRole("button", { name: "Pre-Order" });
  await form.getByLabel("Your name").fill("Test Visitor");
  await form.getByLabel("Mobile number").fill("98765 43210");
  await form.getByLabel("Pick-up day").selectOption("Tomorrow");
  await submit.click();

  const failure = form.getByRole("alert");
  await expect(failure).toBeFocused();
  await expect(failure).toContainText("We could not confirm your pre-order");
  await expect(form.getByLabel("Your name")).toHaveValue("Test Visitor");

  works = true;
  await submit.click();
  await expect(page.getByRole("heading", { name: "Thank you!" })).toBeFocused();
  await expect(page.getByText("Your pre-order has been sent to the shop.")).toBeVisible();
  await expect(page.getByText(/Pick-up: .*27 Dec, 7:00 AM/)).toBeVisible();
  expect(sent).toContain("+919876543210");
  expect(sent).toContain("27 Dec, 7:00 AM");
});

test("a time that has passed today can only be ordered for tomorrow", async ({ page }) => {
  await page.clock.setFixedTime("2026-12-26T21:30:00+05:30");
  await page.waitForLoadState("networkidle");
  const form = page.getByRole("form", { name: "Pre-Order" });
  await form.getByLabel("Your name").fill("Test Visitor");
  await form.getByLabel("Mobile number").fill("98765 43210");
  await form.getByRole("button", { name: "Pre-Order" }).click();

  await expect(form.getByRole("alert")).toContainText("This time has passed today.");
  const time = form.getByLabel("Pick-up time");
  await expect(time).toHaveAttribute("aria-invalid", "true");

  await form.getByLabel("Pick-up day").selectOption("Tomorrow");
  await expect(time).toHaveAttribute("aria-invalid", "false");
  await expect(form.getByRole("alert")).toBeHidden();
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
