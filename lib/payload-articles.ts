import { getPayload } from "payload";
import config from "@payload-config";
import {
  articles as fallbackArticles,
  type Article,
  type ArticleCategory,
} from "./articles";
import { writers as fallbackWriters, type Writer } from "./writers";

import {
  DEFAULT_SITE_SETTINGS,
  hasPlatformSupportOptions,
  type PlatformSupportSettings,
  type PublicComment,
  type SponsorItem,
  type SponsorPlacement,
} from "./types";

export {
  DEFAULT_SITE_SETTINGS,
  hasPlatformSupportOptions,
  type PlatformSupportSettings,
  type PublicComment,
  type SponsorItem,
  type SponsorPlacement,
};

type MaybeMedia = { url?: string | null } | string | number | null | undefined;
type MaybeWriterDoc =
  | {
      id?: string | number;
      slug?: string | null;
      name?: string | null;
      role?: string | null;
      bio?: string | null;
      avatar?: MaybeMedia;
      avatarUrl?: string | null;
      twitter?: string | null;
      linkedin?: string | null;
      featured?: boolean | null;
    }
  | string
  | number
  | null
  | undefined;

type RawArticleDoc = {
  id?: string | number;
  slug?: string | null;
  title?: string | null;
  description?: string | null;
  content?: string | null;
  writer?: MaybeWriterDoc;
  authorName?: string | null;
  publishedDate?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  category?: string | null;
  readTimeMinutes?: number | null;
  featured?: boolean | null;
  trending?: boolean | null;
  isPremium?: boolean | null;
  likesCount?: number | null;
  coverImage?: MaybeMedia;
  coverImageUrl?: string | null;
  coverImageAlt?: string | null;
  coverImageCredit?: string | null;
  subTags?: Array<{ tag?: string | null }> | null;
};

function resolveMediaUrl(media: MaybeMedia, fallbackUrl?: string | null): string | undefined {
  if (media && typeof media === "object" && typeof media.url === "string" && media.url) {
    return media.url;
  }
  return fallbackUrl || undefined;
}

function toIso(raw?: string | null): string | undefined {
  if (!raw) return undefined;
  const d = new Date(raw);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString();
}

function formatDisplayDate(raw?: string | null): string {
  if (!raw) return "";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return raw;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function mapWriterDoc(doc: NonNullable<Exclude<MaybeWriterDoc, string | number>>): Writer {
  return {
    id: doc.slug || String(doc.id || ""),
    slug: doc.slug || String(doc.id || ""),
    name: doc.name || "The Shilingi Times",
    role: doc.role || "Contributor",
    bio: doc.bio || "",
    avatarUrl: resolveMediaUrl(doc.avatar, doc.avatarUrl),
    twitter: doc.twitter || undefined,
    linkedin: doc.linkedin || undefined,
    articleCount: 0,
    featured: Boolean(doc.featured),
  };
}

function mapArticleDoc(doc: RawArticleDoc): Article {
  const writerObj = doc.writer && typeof doc.writer === "object" ? doc.writer : undefined;
  const authorName = writerObj?.name || doc.authorName || "The Shilingi Times";
  const writerSlug = writerObj?.slug || "finesse";
  const category = (doc.category || "Money") as ArticleCategory;
  const content = doc.content || "";
  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  const computedRead = Math.max(1, Math.ceil(wordCount / 220));

  return {
    id: String(doc.id || doc.slug || ""),
    slug: doc.slug || "",
    title: doc.title || "",
    description: doc.description || "",
    content,
    author: authorName,
    writerId: writerSlug,
    date: formatDisplayDate(doc.publishedDate || doc.createdAt),
    category,
    readTimeMinutes: Number(doc.readTimeMinutes) || computedRead,
    featured: Boolean(doc.featured),
    trending: Boolean(doc.trending),
    isPremium: Boolean(doc.isPremium),
    likesCount: typeof doc.likesCount === "number" ? doc.likesCount : 0,
    coverImage: resolveMediaUrl(doc.coverImage, doc.coverImageUrl),
    coverImageAlt:
      doc.coverImageAlt ||
      (doc.coverImage && typeof doc.coverImage === "object" && "alt" in doc.coverImage
        ? ((doc.coverImage as { alt?: string | null }).alt ?? undefined) || undefined
        : undefined),
    coverImageCredit:
      doc.coverImageCredit ||
      (doc.coverImage && typeof doc.coverImage === "object" && "caption" in doc.coverImage
        ? ((doc.coverImage as { caption?: string | null }).caption ?? undefined) || undefined
        : undefined),
    publishedAt: toIso(doc.publishedDate || doc.createdAt),
    updatedAt: toIso(doc.updatedAt || doc.publishedDate || doc.createdAt),
    subTags: Array.isArray(doc.subTags)
      ? doc.subTags.map((item) => item?.tag).filter((t): t is string => Boolean(t))
      : [],
  };
}

async function getPayloadClient() {
  if (!process.env.DATABASE_URL) {
    return null;
  }
  return getPayload({ config });
}

export async function getPublishedArticles(): Promise<Article[]> {
  try {
    const payload = await getPayloadClient();
    if (!payload) return fallbackArticles;

    const result = await payload.find({
      collection: "articles",
      where: {
        _status: {
          equals: "published",
        },
      },
      sort: "-publishedDate",
      depth: 2,
      limit: 100,
    });

    if (!result.docs || result.docs.length === 0) {
      return fallbackArticles;
    }

    return result.docs.map((doc) => mapArticleDoc(doc as unknown as RawArticleDoc));
  } catch (err) {
    console.warn("Payload DB read failed in getPublishedArticles, using fallback:", err);
    return fallbackArticles;
  }
}

export async function getPublishedArticleBySlug(slug: string): Promise<Article | undefined> {
  try {
    const payload = await getPayloadClient();
    if (!payload) {
      return fallbackArticles.find((a) => a.slug === slug);
    }

    const result = await payload.find({
      collection: "articles",
      where: {
        and: [
          { slug: { equals: slug } },
          { _status: { equals: "published" } },
        ],
      },
      depth: 2,
      limit: 1,
    });

    if (result.docs.length > 0) {
      return mapArticleDoc(result.docs[0] as unknown as RawArticleDoc);
    }

    return fallbackArticles.find((a) => a.slug === slug);
  } catch (err) {
    console.warn(`Payload DB read failed for slug "${slug}", using fallback:`, err);
    return fallbackArticles.find((a) => a.slug === slug);
  }
}

export async function getPublishedArticlesByCategory(category: string): Promise<Article[]> {
  const all = await getPublishedArticles();
  return all.filter((a) => a.category.toLowerCase() === category.toLowerCase());
}

export async function getPublishedArticlesByWriter(writerSlug: string): Promise<Article[]> {
  const all = await getPublishedArticles();
  const normalized = writerSlug.toLowerCase();
  return all.filter(
    (a) =>
      a.writerId.toLowerCase() === normalized ||
      a.author.toLowerCase() === normalized
  );
}

export async function getAllWriters(): Promise<Writer[]> {
  try {
    const payload = await getPayloadClient();
    if (!payload) return fallbackWriters;

    const result = await payload.find({
      collection: "writers",
      depth: 1,
      limit: 50,
    });

    if (!result.docs || result.docs.length === 0) {
      return fallbackWriters;
    }

    return result.docs.map((doc) =>
      mapWriterDoc(doc as unknown as NonNullable<Exclude<MaybeWriterDoc, string | number>>)
    );
  } catch (err) {
    console.warn("Payload DB read failed in getAllWriters, using fallback:", err);
    return fallbackWriters;
  }
}

export async function getWriterBySlug(slug: string): Promise<Writer | undefined> {
  try {
    const payload = await getPayloadClient();
    if (!payload) {
      return fallbackWriters.find(
        (w) =>
          w.id === slug ||
          w.slug === slug ||
          w.name.toLowerCase() === slug.toLowerCase()
      );
    }

    const result = await payload.find({
      collection: "writers",
      where: {
        slug: { equals: slug },
      },
      depth: 1,
      limit: 1,
    });

    if (result.docs.length > 0) {
      return mapWriterDoc(
        result.docs[0] as unknown as NonNullable<Exclude<MaybeWriterDoc, string | number>>
      );
    }

    return fallbackWriters.find(
      (w) =>
        w.id === slug ||
        w.slug === slug ||
        w.name.toLowerCase() === slug.toLowerCase()
    );
  } catch (err) {
    console.warn(`Payload DB read failed for writer "${slug}", using fallback:`, err);
    return fallbackWriters.find(
      (w) =>
        w.id === slug ||
        w.slug === slug ||
        w.name.toLowerCase() === slug.toLowerCase()
    );
  }
}

export async function getApprovedCommentsByArticleSlug(slug: string): Promise<PublicComment[]> {
  try {
    const payload = await getPayloadClient();
    if (!payload) return [];

    const articleRes = await payload.find({
      collection: "articles",
      where: {
        and: [
          { slug: { equals: slug } },
          { _status: { equals: "published" } },
        ],
      },
      limit: 1,
      overrideAccess: true,
    });

    if (articleRes.docs.length === 0) return [];

    const commentsRes = await payload.find({
      collection: "comments",
      where: {
        and: [
          { article: { equals: articleRes.docs[0].id } },
          { status: { equals: "approved" } },
        ],
      },
      sort: "-createdAt",
      limit: 50,
      overrideAccess: true,
    });

    return commentsRes.docs.map((doc) => ({
      id: String(doc.id),
      authorName: doc.authorName,
      body: doc.body,
      createdAt: doc.createdAt,
    }));
  } catch (err) {
    console.warn(`Payload DB read failed for comments of "${slug}":`, err);
    return [];
  }
}

export async function getActiveSponsor(
  placement: SponsorPlacement
): Promise<SponsorItem | null> {
  try {
    const payload = await getPayloadClient();
    if (!payload) return null;

    const result = await payload.find({
      collection: "sponsors",
      where: {
        and: [
          { placement: { equals: placement } },
          { active: { equals: true } },
        ],
      },
      sort: "-updatedAt",
      limit: 10,
      overrideAccess: true,
    });

    const now = Date.now();
    const active = result.docs.find((doc) => {
      const startOk = !doc.startsAt || new Date(doc.startsAt).getTime() <= now;
      const endOk = !doc.endsAt || new Date(doc.endsAt).getTime() >= now;
      return startOk && endOk;
    });

    if (!active) return null;

    return {
      id: String(active.id),
      name: active.name,
      placement: active.placement as SponsorPlacement,
      badge: active.badge || "Partner",
      title: active.title,
      description: active.description,
      ctaLabel: active.ctaLabel || "Learn More",
      url: active.url,
    };
  } catch (err) {
    console.warn(`Payload DB read failed for sponsor placement "${placement}":`, err);
    return null;
  }
}

export async function getSiteSettings(): Promise<PlatformSupportSettings> {
  try {
    const payload = await getPayloadClient();
    if (!payload) return DEFAULT_SITE_SETTINGS;

    const doc = await payload.findGlobal({
      slug: "site-settings",
      overrideAccess: true,
    });

    return {
      supportEnabled: Boolean(doc.supportEnabled),
      supportHeadline: doc.supportHeadline || DEFAULT_SITE_SETTINGS.supportHeadline,
      supportDescription: doc.supportDescription || DEFAULT_SITE_SETTINGS.supportDescription,
      supportUrl: doc.supportUrl || undefined,
      mpesaPaybill: doc.mpesaPaybill || undefined,
      mpesaAccount: doc.mpesaAccount || undefined,
      mpesaTill: doc.mpesaTill || undefined,
      minPublishWords: Number(doc.minPublishWords) || DEFAULT_SITE_SETTINGS.minPublishWords,
      targetDraftWords: Number(doc.targetDraftWords) || DEFAULT_SITE_SETTINGS.targetDraftWords,
    };
  } catch (err) {
    console.warn("Payload DB read failed for site-settings, using defaults:", err);
    return DEFAULT_SITE_SETTINGS;
  }
}
