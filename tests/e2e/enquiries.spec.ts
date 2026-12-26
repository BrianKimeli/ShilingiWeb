import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"];

test.describe("Contact & Enquiries", () => {
  test("/contact renders cleanly with zero critical or serious WCAG 2.2 AA violations", async ({
    page,
  }) => {
    const response = await page.goto("/contact");
    expect(response?.status()).toBe(200);

    await expect(
      page.getByRole("heading", { name: /Contact & Partnerships/i })
    ).toBeVisible();

    const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
    const blocking = results.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );
    expect(
      blocking,
      `Accessibility violations on /contact:\n${JSON.stringify(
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

  test("submitting empty /contact form shows accessible validation alert", async ({
    page,
  }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: /Submit enquiry/i }).click();

    await expect(page.getByRole("alert")).toBeVisible();
    await expect(page).toHaveURL(/\/contact$/);
  });

  test("POST /api/enquiries validates payloads and swallows honeypot spam", async ({
    request,
  }) => {
    const bad = await request.post("/api/enquiries", {
      data: { name: "A", email: "bad", consentGiven: false },
    });
    expect(bad.status()).toBe(400);

    const bot = await request.post("/api/enquiries", {
      data: {
        name: "Spam Bot",
        email: "bot@example.com",
        region: "kenya",
        enquiryType: "general",
        message: "Buy cheap links right now on my site!",
        consentGiven: true,
        website: "https://spam.example.com",
      },
    });
    expect(bot.status()).toBe(200);
    const body = await bot.json();
    expect(body.success).toBe(true);
  });

  test("GET /api/enquiries/export requires authentication", async ({
    request,
  }) => {
    const res = await request.get("/api/enquiries/export");
    expect(res.status()).toBe(401);
  });
});
