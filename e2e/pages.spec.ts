import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = ["/", "/menu", "/fitness-fuel", "/offers", "/visit-us"];

// Nothing is sent from these pages, so they run with the service worker, as for a visitor.
test.use({ serviceWorkers: "allow" });

for (const route of routes) {
  test(`${route} loads cleanly and passes WCAG 2.2 AA checks`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (message) => {
      // Next.js downloads styles of linked pages early. On a slow machine Chrome remarks on that.
      if (message.text().includes("was preloaded using link preload but not used")) return;
      if (["error", "warning"].includes(message.type())) problems.push(message.text());
    });
    page.on("pageerror", (error) => problems.push(error.message));

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route);

    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, "sideways scroll").toBe(0);

    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations.map(({ id, nodes }) => [id, nodes.map((node) => node.html)])).toEqual([]);
    expect(problems).toEqual([]);
  });
}

test("every internal link leads somewhere", async ({ page, request }) => {
  await page.goto("/");
  const hrefs = await page
    .locator("a[href]")
    .evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""));

  for (const href of new Set(hrefs.filter((href) => /^[/#]/.test(href)))) {
    const [path, hash] = href.split("#");
    expect((await request.get(path || "/")).status(), href).toBe(200);
    if (hash && (path === "" || path === "/")) {
      await expect(page.locator(`#${hash}`), href).toHaveCount(1);
    }
  }
});

for (const [width, height] of [
  [320, 640],
  [360, 740],
  [844, 390],
  [1024, 768],
  [1280, 720],
] as const) {
  test(`nothing is cut off at ${width} x ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");

    const cutOff = await page.evaluate(() => {
      const screen = document.documentElement.clientWidth;
      const skip = ".sr-only, [inert], [aria-hidden=true], dialog, .overflow-x-auto";
      return [...document.querySelectorAll("p, h1 span, h2, h3, a, button, label, input, select")]
        .filter((element) => element.getClientRects().length > 0 && !element.closest(skip))
        .filter((element) => {
          const { left, right } = element.getBoundingClientRect();
          return left < -1 || right > screen + 1;
        })
        .map((element) => element.textContent?.slice(0, 40));
    });
    expect(cutOff).toEqual([]);
  });
}
