import type { CollectionConfig, PayloadRequest } from "payload";
import { revalidatePath } from "next/cache";

async function safeRevalidateArticleFromComment(
  articleRef: unknown,
  req: PayloadRequest
) {
  try {
    let slug: string | undefined;
    if (articleRef && typeof articleRef === "object" && "slug" in articleRef) {
      slug = (articleRef as { slug?: string | null }).slug || undefined;
    } else if (typeof articleRef === "number" || typeof articleRef === "string") {
      const article = await req.payload.findByID({
        collection: "articles",
        id: articleRef,
        depth: 0,
        overrideAccess: true,
      });
      slug = article?.slug || undefined;
    }
    if (slug) {
      revalidatePath(`/times/${slug}`);
    }
  } catch {
    // Ignored outside Next.js request context
  }
}

export const Comments: CollectionConfig = {
  slug: "comments",
  admin: {
    group: "Audience",
    useAsTitle: "authorName",
    defaultColumns: ["authorName", "article", "status", "createdAt"],
  },
  access: {
    read: ({ req }) => {
      if (req.user) return true;
      return {
        status: {
          equals: "approved",
        },
      };
    },
    create: ({ req }) => req.user?.role === "admin" || req.user?.role === "editor",
    update: ({ req }) => req.user?.role === "admin" || req.user?.role === "editor",
    delete: ({ req }) => req.user?.role === "admin" || req.user?.role === "editor",
  },
  hooks: {
    afterChange: [
      async ({ doc, req }) => {
        await safeRevalidateArticleFromComment(doc?.article, req);
        return doc;
      },
    ],
    afterDelete: [
      async ({ doc, req }) => {
        await safeRevalidateArticleFromComment(doc?.article, req);
        return doc;
      },
    ],
  },
  fields: [
    {
      name: "article",
      type: "relationship",
      relationTo: "articles",
      required: true,
      index: true,
    },
    {
      name: "authorName",
      type: "text",
      required: true,
      maxLength: 80,
    },
    {
      name: "authorEmail",
      type: "email",
      access: {
        read: ({ req }) => Boolean(req.user),
      },
      admin: {
        description: "Hidden from public API responses. For editorial contact only.",
      },
    },
    {
      name: "body",
      type: "textarea",
      required: true,
      maxLength: 1500,
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "approved",
      options: [
        { label: "Approved (Live)", value: "approved" },
        { label: "Pending Review", value: "pending" },
        { label: "Rejected (Hidden)", value: "rejected" },
      ],
      admin: {
        position: "sidebar",
      },
    },
  ],
};
