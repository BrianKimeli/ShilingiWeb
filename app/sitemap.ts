import type { MetadataRoute } from "next";
import { getAllWriters, getPublishedArticles } from "@/lib/payload-articles";
import { SITE_URL } from "@/lib/site";
import { categoriesList } from "@/lib/articles";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, writers] = await Promise.all([
    getPublishedArticles(),
    getAllWriters(),
  ]);

  const articleUrls = articles.map((article) => ({
    url: `${SITE_URL}/times/${article.slug}`,
    lastModified: article.updatedAt ? new Date(article.updatedAt) : undefined,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const publishedCategories = new Set(articles.map((article) => article.category));
  const categoryUrls = categoriesList.filter((cat) => publishedCategories.has(cat)).map((cat) => ({
    url: `${SITE_URL}/times/category/${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    lastModified: undefined,
    changeFrequency: "daily" as const,
    priority: 0.7,
  }));

  const activeWriterIds = new Set(articles.map((article) => article.writerId));
  const writerUrls = writers.filter((writer) => activeWriterIds.has(writer.id)).map((w) => ({
    url: `${SITE_URL}/times/writers/${w.id}`,
    lastModified: undefined,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const latest = articles
    .map((a) => (a.updatedAt ? new Date(a.updatedAt).getTime() : 0))
    .reduce((max, t) => Math.max(max, t), 0);
  const latestDate = latest ? new Date(latest) : undefined;

  return [
    { url: SITE_URL, lastModified: latestDate, changeFrequency: "daily" as const, priority: 1.0 },
    ...articleUrls,
    ...categoryUrls,
    ...writerUrls,
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly" as const, priority: 0.2 },
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly" as const, priority: 0.2 },
    { url: `${SITE_URL}/times/privacy`, changeFrequency: "yearly" as const, priority: 0.2 },
    { url: `${SITE_URL}/times/terms`, changeFrequency: "yearly" as const, priority: 0.2 },
  ];
}
