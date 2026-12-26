import type { CollectionConfig } from "payload";

export const EnquiryExports: CollectionConfig = {
  slug: "enquiry-exports",
  admin: {
    group: "Audience",
    useAsTitle: "exportedAt",
    defaultColumns: ["exportedAt", "actorEmail", "rowCount", "filters"],
    description: "Append-only audit log of enquiry CSV exports.",
  },
  access: {
    read: ({ req }) =>
      req.user?.role === "admin" || req.user?.role === "editor",
    // Append-only via server endpoint (overrideAccess: true)
    create: () => false,
    update: () => false,
    delete: () => false,
  },
  fields: [
    {
      name: "exportedAt",
      type: "date",
      required: true,
      defaultValue: () => new Date().toISOString(),
    },
    {
      name: "actor",
      type: "relationship",
      relationTo: "users",
    },
    {
      name: "actorEmail",
      type: "email",
      required: true,
    },
    {
      name: "rowCount",
      type: "number",
      required: true,
      min: 0,
    },
    {
      name: "filters",
      type: "text",
    },
  ],
};
