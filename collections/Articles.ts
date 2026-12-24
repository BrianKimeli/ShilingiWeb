import type { CollectionConfig } from "payload";
import { revalidatePath } from "next/cache";

const MIN_PUBLISH_WORDS = 600;

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function stripEmDashes(value: string): string {
  return value
    .replace(/\s*\u2014\s*/g, ", ")
    .replace(/\u2014/g, ", ")
    .replace(/,\s*,/g, ",")
    .replace(/\s+([,.;:!?])/g, "$1");
}

function countWords(content: string): number {
  return content.trim().split(/\s+/).filter(Boolean).length;
}

function estimateReadTimeMinutes(words: number): number {
  return Math.max(1, Math.ceil(words / 220));
}

function safeRevalidateArticlePaths(slug?: string | null) {
  try {
    revalidatePath("/");
    revalidatePath("/times");
    revalidatePath("/sitemap.xml");
    revalidatePath("/feed.xml");
    if (slug) {
      revalidatePath(`/times/${slug}`);
    }
  } catch {
    // Ignored when running outside a Next.js request context (e.g., CLI seed/draft scripts)
  }
}

export const Articles: CollectionConfig = {
  slug: "articles",
  admin: {
    group: "Editorial",
    useAsTitle: "title",
    defaultColumns: ["title", "category", "wordCount", "editorialStatus", "_status", "publishedDate"],
  },
  versions: {
    drafts: true,
  },
  access: {
    read: ({ req }) => {
      if (req.user) return true;
      return {
        _status: {
          equals: "published",
        },
      };
    },
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => req.user?.role === "admin" || req.user?.role === "editor",
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data) return data;

        if (typeof data.title === "string") {
          data.title = stripEmDashes(data.title).trim();
        }
        if (typeof data.description === "string") {
          data.description = stripEmDashes(data.description).trim();
        }
        if (typeof data.content === "string") {
          data.content = stripEmDashes(data.content);
          const words = countWords(data.content);
          data.wordCount = words;
          data.readTimeMinutes = estimateReadTimeMinutes(words);
        }

        if (!data.slug && typeof data.title === "string" && data.title.trim()) {
          data.slug = slugify(data.title);
        } else if (typeof data.slug === "string" && data.slug.trim()) {
          data.slug = slugify(data.slug);
        }

        return data;
      },
    ],
    beforeChange: [
      ({ data, req }) => {
        if (!data) return data;
        // AI agents are never allowed to auto-publish articles
        if (req.user?.role === "ai-agent") {
          data._status = "draft";
          data.editorialStatus = "ai_draft";
        }
        return data;
      },
    ],
    afterChange: [
      ({ doc }) => {
        safeRevalidateArticlePaths(doc?.slug);
        return doc;
      },
    ],
    afterDelete: [
      ({ doc }) => {
        safeRevalidateArticlePaths(doc?.slug);
        return doc;
      },
    ],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: {
        description: "Auto-generated from title if left empty.",
      },
    },
    {
      name: "description",
      type: "textarea",
      required: true,
      admin: {
        description: "Short deck shown on cards, SEO meta, and RSS feed.",
      },
    },
    {
      name: "content",
      type: "textarea",
      required: true,
      validate: (value: unknown, { siblingData }: { siblingData?: Record<string, unknown> }) => {
        if (typeof value !== "string" || !value.trim()) {
          return "Article content is required.";
        }
        const words = countWords(value);
        if (siblingData?._status === "published" && words < MIN_PUBLISH_WORDS) {
          return `Published articles must be at least ${MIN_PUBLISH_WORDS} words (currently ${words}). Save as a draft while writing.`;
        }
        return true;
      },
      admin: {
        rows: 22,
        description:
          "Markdown body (supports ##/### headings, lists, tables, links, images, and > [!NOTE], > [!TIP], > [!WARNING] callouts). Em dashes are automatically removed. Minimum 600 words required to publish.",
      },
    },
    {
      name: "category",
      type: "select",
      required: true,
      options: [
        { label: "Tech", value: "Tech" },
        { label: "Business", value: "Business" },
        { label: "Markets", value: "Markets" },
        { label: "Wealth", value: "Wealth" },
        { label: "Policy", value: "Policy" },
        { label: "Money", value: "Money" },
      ],
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "writer",
      type: "relationship",
      relationTo: "writers",
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "authorName",
      type: "text",
      admin: {
        position: "sidebar",
        description: "Optional fallback author display name when no writer profile is linked.",
      },
    },
    {
      name: "coverImage",
      type: "upload",
      relationTo: "media",
      validate: (
        value: unknown,
        { siblingData }: { siblingData?: Record<string, unknown> }
      ) => {
        if (siblingData?._status !== "published") return true;

        const externalUrl =
          typeof siblingData.coverImageUrl === "string"
            ? siblingData.coverImageUrl.trim()
            : "";
        if (!value && !externalUrl) {
          return "Published articles need a relevant cover image.";
        }
        if (externalUrl && !value) {
          if (typeof siblingData.coverImageAlt !== "string" || !siblingData.coverImageAlt.trim()) {
            return "Add descriptive alt text for the external cover image.";
          }
          if (
            typeof siblingData.coverImageCredit !== "string" ||
            !siblingData.coverImageCredit.trim()
          ) {
            return "Add the image source or credit for the external cover image.";
          }
        }
        return true;
      },
      admin: {
        description:
          "Required to publish. Use an owned or properly licensed image, not an AI-generated image.",
      },
    },
    {
      name: "coverImageUrl",
      type: "text",
      admin: {
        description:
          "Optional external image URL. Published articles using this must also include alt text and source/credit below.",
      },
    },
    {
      name: "coverImageAlt",
      type: "text",
      admin: {
        description: "Describe what is visible in an external cover image.",
      },
    },
    {
      name: "coverImageCredit",
      type: "text",
      admin: {
        description: "Image source, photographer, or license credit for an external cover image.",
      },
    },
    {
      name: "publishedDate",
      type: "date",
      defaultValue: () => new Date().toISOString(),
      admin: {
        position: "sidebar",
        description: "Original publication date. Keep this date when editing an existing article.",
      },
    },
    {
      name: "wordCount",
      type: "number",
      defaultValue: 0,
      admin: {
        position: "sidebar",
        readOnly: true,
        description: "Automatically calculated from content on save.",
      },
    },
    {
      name: "readTimeMinutes",
      type: "number",
      min: 1,
      admin: {
        position: "sidebar",
        readOnly: true,
        description: "Automatically estimated at 220 words per minute.",
      },
    },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: false,
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "trending",
      type: "checkbox",
      defaultValue: false,
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "isPremium",
      type: "checkbox",
      defaultValue: false,
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "likesCount",
      type: "number",
      defaultValue: 0,
      min: 0,
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "subTags",
      type: "array",
      fields: [
        {
          name: "tag",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "editorialStatus",
      type: "select",
      defaultValue: "in_review",
      options: [
        { label: "AI Draft", value: "ai_draft" },
        { label: "In Review", value: "in_review" },
        { label: "Approved", value: "approved" },
        { label: "Published", value: "published" },
      ],
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "aiMetadata",
      type: "group",
      label: "AI Drafting Metadata",
      fields: [
        {
          name: "generatedByAI",
          type: "checkbox",
          defaultValue: false,
        },
        {
          name: "model",
          type: "text",
        },
        {
          name: "promptTopic",
          type: "text",
        },
        {
          name: "editorialScore",
          type: "number",
          min: 0,
          max: 10,
        },
        {
          name: "editorFeedback",
          type: "textarea",
        },
        {
          name: "sources",
          type: "array",
          fields: [
            {
              name: "title",
              type: "text",
              required: true,
            },
            {
              name: "url",
              type: "text",
              required: true,
            },
          ],
        },
      ],
    },
  ],
};
