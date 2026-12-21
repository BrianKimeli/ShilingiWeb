import type { GlobalConfig } from "payload";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Site Settings",
  admin: {
    group: "Platform",
  },
  access: {
    read: () => true,
    update: ({ req }) => req.user?.role === "admin" || req.user?.role === "editor",
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Platform Support",
          description:
            "Optional reader support details for The Shilingi Times as a whole. Hidden from the site until enabled with at least one payment option.",
          fields: [
            {
              name: "supportEnabled",
              type: "checkbox",
              label: "Show Support The Shilingi Times option",
              defaultValue: false,
            },
            {
              name: "supportHeadline",
              type: "text",
              defaultValue: "Support The Shilingi Times",
            },
            {
              name: "supportDescription",
              type: "textarea",
              defaultValue:
                "Independent Kenyan and East African financial reporting takes real research. Support the newsroom directly using the verified options below.",
            },
            {
              name: "supportUrl",
              type: "text",
              admin: {
                description:
                  "Optional external support link (Paystack, Buy Me a Coffee, M-Changa, etc.).",
              },
            },
            {
              name: "mpesaPaybill",
              type: "text",
              admin: {
                description: "Optional verified M-Pesa Paybill number for the publication.",
              },
            },
            {
              name: "mpesaAccount",
              type: "text",
              admin: {
                description: "Optional M-Pesa Paybill account name or number.",
              },
            },
            {
              name: "mpesaTill",
              type: "text",
              admin: {
                description: "Optional verified M-Pesa Buy Goods Till number.",
              },
            },
          ],
        },
        {
          label: "Editorial Standards",
          description: "Publishing quality defaults shared with editors and AI drafting agents.",
          fields: [
            {
              name: "minPublishWords",
              type: "number",
              defaultValue: 600,
              min: 200,
              admin: {
                description: "Minimum word count recommended before publishing an article.",
              },
            },
            {
              name: "targetDraftWords",
              type: "number",
              defaultValue: 950,
              min: 500,
              admin: {
                description: "Target length for LangGraph AI article drafts.",
              },
            },
          ],
        },
      ],
    },
  ],
};
