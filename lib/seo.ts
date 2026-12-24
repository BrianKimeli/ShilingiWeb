import type { Metadata } from "next";
import type { Article } from "./articles";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site";

function buildOgImageUrl(params: {
  title: string;
  category?: string;
  author?: string;
  readTime?: number;
}) {
  const sp = new URLSearchParams({ title: params.title });
  if (params.category) sp.set("category", params.category);
  if (params.author) sp.set("author", params.author);
  if (params.readTime) sp.set("readTime", String(params.readTime));
  return `${SITE_URL}/api/og?${sp.toString()}`;
}

function resolveAbsoluteImageUrl(url?: string): string | undefined {
  if (!url) return undefined;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  if (url.startsWith("/")) return `${SITE_URL}${url}`;
  return `${SITE_URL}/${url}`;
}

export function buildArticleMetadata(article: Article): Metadata {
  const url = `${SITE_URL}/times/${article.slug}`;
  const title = article.title;
  const ogImage =
    resolveAbsoluteImageUrl(article.coverImage) ||
    buildOgImageUrl({
      title: article.title,
      category: article.category,
      author: article.author,
      readTime: article.readTimeMinutes,
    });

  return {
    title,
    description: article.description,
    authors: [{ name: article.author }],
    keywords: [
      article.category,
      "personal finance",
      "Africa",
      "money",
      SITE_NAME,
      ...(article.subTags || []),
    ],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description: article.description,
      siteName: SITE_NAME,
      publishedTime: article.publishedAt || article.date,
      modifiedTime: article.updatedAt || article.publishedAt,
      section: article.category,
      authors: [article.author],
      locale: "en_US",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: article.coverImageAlt || title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: article.description,
      images: [ogImage],
    },
    robots: { index: true, follow: true },
  };
}

export function articleJsonLd(article: Article) {
  const image =
    resolveAbsoluteImageUrl(article.coverImage) ||
    buildOgImageUrl({
      title: article.title,
      category: article.category,
      author: article.author,
      readTime: article.readTimeMinutes,
    });

  const author =
    article.writerId === "shilingi-times-editorial-desk"
      ? {
          "@type": "Organization",
          name: article.author,
          url: `${SITE_URL}/times/writers/${article.writerId}`,
        }
      : {
          "@type": "Person",
          name: article.author,
          url: `${SITE_URL}/times/writers/${article.writerId}`,
        };

  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.description,
    image: [image],
    author,
    datePublished: article.publishedAt || article.date,
    dateModified: article.updatedAt || article.publishedAt || article.date,
    articleSection: article.category,
    keywords: (article.subTags || []).join(", ") || undefined,
    inLanguage: "en",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/times/${article.slug}`,
    },
    publisher: organizationJsonLd(),
  };
}

export function organizationJsonLd() {
  return {
    "@type": "NewsMediaOrganization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/shilingi-icon.png`,
      width: 512,
      height: 512,
    },
    sameAs: ["https://x.com/shilingiapp"],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    inLanguage: "en",
    publisher: organizationJsonLd(),
  };
}

const defaultTimesOg = buildOgImageUrl({
  title: "Money, Markets, and Business Across East Africa",
  category: "Daily Edition",
});

export const timesHomeMetadata: Metadata = {
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
    types: { "application/rss+xml": `${SITE_URL}/feed.xml` },
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    images: [{ url: defaultTimesOg, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [defaultTimesOg],
  },
  robots: { index: true, follow: true },
};
