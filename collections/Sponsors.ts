import type { CollectionConfig } from "payload";

export const Sponsors: CollectionConfig = {
  slug: "sponsors",
  admin: {
    group: "Platform",
    useAsTitle: "name",
    defaultColumns: ["name", "placement", "active", "startsAt", "endsAt"],
  },
  access: {
    read: () => true,
    create: ({ req }) => req.user?.role === "admin" || req.user?.role === "editor",
    update: ({ req }) => req.user?.role === "admin" || req.user?.role === "editor",
    delete: ({ req }) => req.user?.role === "admin" || req.user?.role === "editor",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "placement",
      type: "select",
      required: true,
      options: [
        { label: "Leaderboard Banner", value: "leaderboard" },
        { label: "In-Article Card", value: "in-article" },
        { label: "Sponsored Spotlight", value: "sponsored" },
      ],
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "badge",
      type: "text",
      defaultValue: "Partner",
    },
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "description",
      type: "textarea",
      required: true,
    },
    {
      name: "ctaLabel",
      type: "text",
      defaultValue: "Learn More",
    },
    {
      name: "url",
      type: "text",
      required: true,
    },
    {
      name: "active",
      type: "checkbox",
      defaultValue: true,
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "startsAt",
      type: "date",
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "endsAt",
      type: "date",
      admin: {
        position: "sidebar",
      },
    },
  ],
};
