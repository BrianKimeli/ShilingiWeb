import type { CollectionConfig } from "payload";
import {
  ENQUIRY_REGIONS,
  ENQUIRY_STATUSES,
  ENQUIRY_TYPES,
  generateReferenceCode,
} from "../lib/enquiries";

function extractId(value: unknown): string {
  if (!value) return "";
  if (typeof value === "object" && "id" in value) {
    return String((value as { id?: unknown }).id ?? "");
  }
  return String(value);
}

type AuditEntry = {
  timestamp: string;
  actor: string;
  action: string;
  details: string;
};

export const Enquiries: CollectionConfig = {
  slug: "enquiries",
  admin: {
    group: "Audience",
    useAsTitle: "referenceCode",
    defaultColumns: [
      "referenceCode",
      "name",
      "enquiryType",
      "region",
      "status",
      "owner",
      "createdAt",
    ],
  },
  access: {
    read: ({ req }) =>
      req.user?.role === "admin" || req.user?.role === "editor",
    create: ({ req }) =>
      req.user?.role === "admin" || req.user?.role === "editor",
    update: ({ req }) =>
      req.user?.role === "admin" || req.user?.role === "editor",
    delete: ({ req }) => req.user?.role === "admin",
  },
  hooks: {
    beforeChange: [
      ({ data, operation, originalDoc, req }) => {
        if (!data) return data;

        const now = new Date().toISOString();
        const actor =
          req.user?.email || (operation === "create" ? "public-form" : "system");
        const existingLog: AuditEntry[] = Array.isArray(originalDoc?.auditLog)
          ? originalDoc.auditLog
          : [];

        if (operation === "create") {
          if (!data.referenceCode) {
            data.referenceCode = generateReferenceCode();
          }
          if (!data.consentTimestamp && data.consentGiven) {
            data.consentTimestamp = now;
          }
          data.auditLog = [
            ...existingLog,
            {
              timestamp: now,
              actor,
              action: "created",
              details: `Enquiry submitted (${data.enquiryType || "general"})`,
            },
          ];
          return data;
        }

        if (operation === "update" && originalDoc) {
          const changes: string[] = [];

          if (data.status && data.status !== originalDoc.status) {
            changes.push(`status: ${originalDoc.status} -> ${data.status}`);
          }

          if ("owner" in data) {
            const prevOwner = extractId(originalDoc.owner);
            const nextOwner = extractId(data.owner);
            if (prevOwner !== nextOwner) {
              changes.push(
                `owner: ${prevOwner || "unassigned"} -> ${nextOwner || "unassigned"}`
              );
            }
          }

          if (
            "internalNotes" in data &&
            (data.internalNotes ?? "") !== (originalDoc.internalNotes ?? "")
          ) {
            changes.push("internal notes updated");
          }

          if (changes.length > 0) {
            data.auditLog = [
              ...existingLog,
              {
                timestamp: now,
                actor,
                action: "updated",
                details: changes.join("; "),
              },
            ];
          }
        }

        return data;
      },
    ],
  },
  fields: [
    {
      name: "referenceCode",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: {
        readOnly: true,
        description: "Auto-generated reference code shown to the submitter.",
      },
    },
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "email",
      type: "email",
      required: true,
      index: true,
    },
    {
      name: "organization",
      type: "text",
    },
    {
      name: "region",
      type: "select",
      required: true,
      defaultValue: "kenya",
      options: [...ENQUIRY_REGIONS],
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "enquiryType",
      type: "select",
      required: true,
      defaultValue: "general",
      options: [...ENQUIRY_TYPES],
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "message",
      type: "textarea",
      required: true,
    },
    {
      name: "consentGiven",
      type: "checkbox",
      required: true,
      defaultValue: false,
      admin: {
        readOnly: true,
        description: "Kenya Data Protection Act 2019 privacy consent.",
      },
    },
    {
      name: "consentTimestamp",
      type: "date",
      admin: {
        readOnly: true,
      },
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "new",
      options: [...ENQUIRY_STATUSES],
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "owner",
      type: "relationship",
      relationTo: "users",
      admin: {
        position: "sidebar",
        description: "Assigned editor or commercial owner.",
      },
    },
    {
      name: "internalNotes",
      type: "textarea",
      admin: {
        description: "Internal follow-up notes (never visible publicly).",
      },
    },
    {
      name: "auditLog",
      type: "array",
      admin: {
        readOnly: true,
        description: "Immutable history of status, owner, and note changes.",
      },
      fields: [
        {
          name: "timestamp",
          type: "date",
          required: true,
        },
        {
          name: "actor",
          type: "text",
          required: true,
        },
        {
          name: "action",
          type: "text",
          required: true,
        },
        {
          name: "details",
          type: "text",
          required: true,
        },
      ],
    },
  ],
};
