import test from "node:test";
import assert from "node:assert/strict";
import {
  EnquirySubmissionSchema,
  escapeCsvCell,
  generateReferenceCode,
  serializeEnquiriesCsv,
} from "../../lib/enquiries";

test("EnquirySubmissionSchema accepts valid submissions", () => {
  const result = EnquirySubmissionSchema.safeParse({
    name: "Jane Mwangi",
    email: "jane@example.com",
    organization: "Acme Fintech",
    region: "kenya",
    enquiryType: "partnership",
    message: "We would like to discuss a quarterly sponsorship package.",
    consentGiven: true,
  });
  assert.equal(result.success, true);
});

test("EnquirySubmissionSchema rejects invalid email, short message, and missing consent", () => {
  const result = EnquirySubmissionSchema.safeParse({
    name: "Jane",
    email: "invalid-email",
    region: "kenya",
    enquiryType: "general",
    message: "Hi",
    consentGiven: false,
  });
  assert.equal(result.success, false);
  const paths = result.error.issues.map((i) => i.path[0]);
  assert.ok(paths.includes("email"));
  assert.ok(paths.includes("message"));
  assert.ok(paths.includes("consentGiven"));
});

test("generateReferenceCode follows ENQ-YYYY-XXXXXX format", () => {
  const code = generateReferenceCode(new Date("2026-12-26T00:00:00Z"));
  assert.match(code, /^ENQ-2026-[0-9A-F]{6}$/);
});

test("escapeCsvCell neutralizes formula injection and escapes special chars", () => {
  assert.equal(escapeCsvCell("=CMD|' /C calc'!A0"), "'=CMD|' /C calc'!A0");
  assert.equal(escapeCsvCell("+1+1"), "'+1+1");
  assert.equal(escapeCsvCell("-100"), "'-100");
  assert.equal(escapeCsvCell("@SUM(A1:A2)"), "'@SUM(A1:A2)");
  assert.equal(escapeCsvCell('Hello, "World"'), '"Hello, ""World"""');
  assert.equal(escapeCsvCell("Line 1\nLine 2"), '"Line 1\nLine 2"');
  assert.equal(escapeCsvCell(null), "");
});

test("serializeEnquiriesCsv emits UTF-8 BOM, headers, and escaped rows", () => {
  const csv = serializeEnquiriesCsv([
    {
      referenceCode: "ENQ-2026-ABCDEF",
      createdAt: "2026-12-26T10:00:00.000Z",
      status: "new",
      enquiryType: "advertising",
      region: "kenya",
      name: "=Evil",
      email: "test@example.com",
      organization: "Brand, Inc.",
      owner: "Editor One",
      message: 'Interested in "Q1" slot',
      consentGiven: true,
      consentTimestamp: "2026-12-26T10:00:00.000Z",
    },
  ]);

  assert.ok(csv.startsWith("\uFEFFReference,Submitted At,Status"));
  assert.ok(csv.includes("'=Evil"));
  assert.ok(csv.includes('"Brand, Inc."'));
  assert.ok(csv.includes('"Interested in ""Q1"" slot"'));
});
