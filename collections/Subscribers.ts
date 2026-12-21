import type { CollectionConfig } from "payload";

export const Subscribers: CollectionConfig = {
  slug: "subscribers",
  admin: {
    group: "Audience",
    useAsTitle: "email",
    defaultColumns: ["email", "status", "source", "createdAt"],
  },
  access: {
    read: ({ req }) => req.user?.role === "admin" || req.user?.role === "editor",
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => req.user?.role === "admin" || req.user?.role === "editor",
    delete: ({ req }) => req.user?.role === "admin" || req.user?.role === "editor",
  },
  fields: [
    {
      name: "email",
      type: "email",
      required: true,
      unique: true,
      index: true,
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "active",
      options: [
        { label: "Active", value: "active" },
        { label: "Unsubscribed", value: "unsubscribed" },
      ],
    },
    {
      name: "source",
      type: "select",
      defaultValue: "morning-brief",
      options: [
        { label: "Morning Brief", value: "morning-brief" },
        { label: "Insider Modal", value: "insider-modal" },
        { label: "Article", value: "article" },
      ],
    },
    {
      name: "subscribedAt",
      type: "date",
      defaultValue: () => new Date().toISOString(),
    },
  ],
};
