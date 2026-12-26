import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"];

test.describe("Smoke checks and security headers", () => {
  test("/times renders masthead, navigation, and security headers", async ({
    page,
  }) => {
    const response = await page.goto("/times");
    expect(response, "Response for /times should exist").not.toBeNull();
    expect(response!.status()).toBe(200);

    const headers = response!.headers();
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBeTruthy();
    expect(headers["x-frame-options"]).toBe("SAMEORIGIN");

    await expect(
      page.getByText("The Shilingi Times", { exact: true }).first()
    ).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Topics" })).toBeVisible();
  });

  test("/privacy exposes both app and website policies", async ({ page }) => {
    const response = await page.goto("/privacy");
    expect(response?.status()).toBe(200);

    await expect(page.locator("#app")).toBeVisible();
    await expect(page.locator("#website")).toBeVisible();
  });

  test("SEO and feed endpoints respond with 200", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain("sitemap.xml");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain("<urlset");

    const feed = await request.get("/feed.xml");
    expect(feed.status()).toBe(200);
    expect(await feed.text()).toContain("<rss");
  });

  test("POST /api/newsletter/subscribe rejects invalid email", async ({
    request,
  }) => {
    const res = await request.post("/api/newsletter/subscribe", {
      data: { email: "not-an-email" },
    });
    expect(res.status()).toBe(400);
  });
});

test.describe("WCAG 2.2 AA accessibility", () => {
  for (const route of ["/times", "/privacy"]) {
    test(`${route} has no critical or serious axe violations`, async ({
      page,
    }) => {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(WCAG_TAGS)
        .analyze();

      const blocking = results.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious"
      );
      expect(
        blocking,
        `Accessibility violations on ${route}:\n${JSON.stringify(
          blocking.map((v) => ({
            id: v.id,
            impact: v.impact,
            help: v.help,
            nodes: v.nodes.map((n) => n.target),
          })),
          null,
          2
        )}`
      ).toEqual([]);
    });
  }
});
