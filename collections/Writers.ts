import type { CollectionConfig } from "payload";

export const Writers: CollectionConfig = {
  slug: "writers",
  admin: {
    group: "Editorial",
    useAsTitle: "name",
    defaultColumns: ["name", "role", "featured", "slug"],
  },
  access: {
    read: () => true,
    create: ({ req }) => req.user?.role === "admin" || req.user?.role === "editor",
    update: ({ req }) => req.user?.role === "admin" || req.user?.role === "editor",
    delete: ({ req }) => req.user?.role === "admin",
  },
  fields: [
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: {
        description: "URL-safe identifier used in /times/writers/[slug]",
      },
    },
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "role",
      type: "text",
      required: true,
    },
    {
      name: "bio",
      type: "textarea",
      required: true,
    },
    {
      name: "avatar",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "avatarUrl",
      type: "text",
      admin: {
        description: "Optional external avatar URL fallback",
      },
    },
    {
      name: "twitter",
      type: "text",
    },
    {
      name: "linkedin",
      type: "text",
    },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: false,
    },
  ],
};
