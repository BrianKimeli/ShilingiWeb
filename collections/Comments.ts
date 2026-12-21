import type { CollectionConfig } from "payload";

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
      defaultValue: "pending",
      options: [
        { label: "Pending Review", value: "pending" },
        { label: "Approved", value: "approved" },
        { label: "Rejected", value: "rejected" },
      ],
      admin: {
        position: "sidebar",
      },
    },
  ],
};
