import test from "node:test";
import assert from "node:assert/strict";
import { getHostname, SITE_URL } from "../../lib/site";
import { articleJsonLd, buildArticleMetadata } from "../../lib/seo";
import type { Article } from "../../lib/articles";

const baseArticle: Article = {
  id: "1",
  slug: "test-article",
  title: "Understanding Treasury Bills in Kenya",
  description: "A practical guide to investing in Kenyan T-Bills.",
  content: "Treasury bills are short-term government securities.",
  author: "Steve Sumbi",
  writerId: "steve-sumbi",
  date: "Dec 26, 2026",
  publishedAt: "2026-12-26T09:00:00.000Z",
  updatedAt: "2026-12-26T10:00:00.000Z",
  category: "Markets",
  readTimeMinutes: 4,
  subTags: ["t-bills", "kenya"],
};

test("getHostname parses valid URLs and falls back for invalid input", () => {
  assert.equal(getHostname("https://shilingi.net", "fallback.test"), "shilingi.net");
  assert.equal(getHostname("https://shilingi.net/app", "fallback.test"), "shilingi.net");
  assert.equal(getHostname("not-a-url", "fallback.test"), "fallback.test");
});

test("buildArticleMetadata resolves relative coverImage URLs to absolute URLs", () => {
  const meta = buildArticleMetadata({
    ...baseArticle,
    coverImage: "/api/media/file/sample.jpg",
    coverImageAlt: "Nairobi skyline",
  });

  const expected = `${SITE_URL}/api/media/file/sample.jpg`;
  const ogImages = meta.openGraph?.images;
  assert.ok(Array.isArray(ogImages) && ogImages.length > 0);
  const firstOg = ogImages[0] as { url: string; alt?: string };
  assert.equal(firstOg.url, expected);
  assert.equal(firstOg.alt, "Nairobi skyline");

  const twitterImages = meta.twitter?.images;
  assert.ok(Array.isArray(twitterImages) && twitterImages.length > 0);
  assert.equal(twitterImages[0], expected);
});

test("articleJsonLd preserves absolute URLs and falls back to /api/og", () => {
  const withAbs = articleJsonLd({
    ...baseArticle,
    coverImage: "https://images.example.com/photo.jpg",
  });
  assert.deepEqual(withAbs.image, ["https://images.example.com/photo.jpg"]);

  const withoutCover = articleJsonLd(baseArticle);
  assert.ok(Array.isArray(withoutCover.image));
  assert.match(String(withoutCover.image[0]), /\/api\/og\?/);
});
