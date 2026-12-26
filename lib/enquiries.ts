import crypto from "node:crypto";
import { z } from "zod";

export const ENQUIRY_TYPES = [
  { label: "Advertising & Sponsorship", value: "advertising" },
  { label: "Partnership", value: "partnership" },
  { label: "Editorial Tip or Pitch", value: "editorial" },
  { label: "General Enquiry", value: "general" },
] as const;

export const ENQUIRY_REGIONS = [
  { label: "Kenya", value: "kenya" },
  { label: "Uganda", value: "uganda" },
  { label: "Tanzania", value: "tanzania" },
  { label: "Rwanda", value: "rwanda" },
  { label: "East Africa (Regional)", value: "east-africa" },
  { label: "Other", value: "other" },
] as const;

export const ENQUIRY_STATUSES = [
  { label: "New", value: "new" },
  { label: "In Review", value: "in_review" },
  { label: "Responded", value: "responded" },
  { label: "Archived", value: "archived" },
] as const;

export const ENQUIRY_TYPE_VALUES = ENQUIRY_TYPES.map((t) => t.value) as [
  "advertising",
  "partnership",
  "editorial",
  "general",
];

export const ENQUIRY_REGION_VALUES = ENQUIRY_REGIONS.map((r) => r.value) as [
  "kenya",
  "uganda",
  "tanzania",
  "rwanda",
  "east-africa",
  "other",
];

export const ENQUIRY_STATUS_VALUES = ENQUIRY_STATUSES.map((s) => s.value) as [
  "new",
  "in_review",
  "responded",
  "archived",
];

export type EnquiryType = (typeof ENQUIRY_TYPE_VALUES)[number];
export type EnquiryRegion = (typeof ENQUIRY_REGION_VALUES)[number];
export type EnquiryStatus = (typeof ENQUIRY_STATUS_VALUES)[number];

export const EnquirySubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name cannot exceed 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email cannot exceed 160 characters."),
  organization: z
    .string()
    .trim()
    .max(120, "Organization cannot exceed 120 characters.")
    .optional()
    .or(z.literal("")),
  region: z.enum(ENQUIRY_REGION_VALUES).default("kenya"),
  enquiryType: z.enum(ENQUIRY_TYPE_VALUES, {
    message: "Please select an enquiry type.",
  }),
  message: z
    .string()
    .trim()
    .min(15, "Please share at least 15 characters about your enquiry.")
    .max(3000, "Message cannot exceed 3,000 characters."),
  consentGiven: z.literal(true, {
    message: "Please confirm you agree to our privacy policy.",
  }),
  website: z.string().optional(),
});

export type EnquirySubmissionInput = z.infer<typeof EnquirySubmissionSchema>;

export function generateReferenceCode(date: Date = new Date()): string {
  const year = date.getUTCFullYear();
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `ENQ-${year}-${suffix}`;
}

const FORMULA_PREFIX_REGEX = /^[=+\-@\t\r]/;

export function escapeCsvCell(value: unknown): string {
  if (value === null || value === undefined) return "";
  let text = String(value);

  // Neutralize spreadsheet formula injection (CWE-1236)
  if (FORMULA_PREFIX_REGEX.test(text) || FORMULA_PREFIX_REGEX.test(text.trimStart())) {
    text = `'${text}`;
  }

  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export type EnquiryCsvRow = {
  referenceCode: string;
  createdAt: string;
  status: string;
  enquiryType: string;
  region: string;
  name: string;
  email: string;
  organization?: string | null;
  owner?: string | null;
  message: string;
  consentGiven: boolean;
  consentTimestamp?: string | null;
};

const CSV_HEADERS = [
  "Reference",
  "Submitted At",
  "Status",
  "Type",
  "Region",
  "Name",
  "Email",
  "Organization",
  "Owner",
  "Message",
  "Consent Given",
  "Consent Timestamp",
] as const;

export function serializeEnquiriesCsv(rows: EnquiryCsvRow[]): string {
  const headerLine = CSV_HEADERS.map((h) => escapeCsvCell(h)).join(",");
  const dataLines = rows.map((row) =>
    [
      row.referenceCode,
      row.createdAt,
      row.status,
      row.enquiryType,
      row.region,
      row.name,
      row.email,
      row.organization ?? "",
      row.owner ?? "",
      row.message,
      row.consentGiven ? "yes" : "no",
      row.consentTimestamp ?? "",
    ]
      .map((cell) => escapeCsvCell(cell))
      .join(",")
  );
  // Prepend UTF-8 BOM so Excel opens diacritics/symbols cleanly
  return `\uFEFF${[headerLine, ...dataLines].join("\r\n")}\r\n`;
}
