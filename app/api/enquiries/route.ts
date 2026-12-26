import { NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";
import {
  EnquirySubmissionSchema,
  generateReferenceCode,
} from "@/lib/enquiries";

const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_SUBMISSIONS_PER_WINDOW = 5;
const DUPLICATE_WINDOW_MS = 24 * 60 * 60 * 1000;

const rateLimitStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) || []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= MAX_SUBMISSIONS_PER_WINDOW) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = EnquirySubmissionSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ||
          "Please check your enquiry details and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  // Silently accept honeypot bot submissions
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({
      success: true,
      referenceCode: "ENQ-RECEIVED",
      message: "Thank you. Your enquiry has been received.",
    });
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        error:
          "Too many enquiries submitted recently. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: "Enquiry database is not configured yet." },
      { status: 503 }
    );
  }

  const email = parsed.data.email.toLowerCase();

  try {
    const payload = await getPayload({ config });

    const since = new Date(Date.now() - DUPLICATE_WINDOW_MS).toISOString();
    const duplicate = await payload.find({
      collection: "enquiries",
      where: {
        and: [
          { email: { equals: email } },
          { enquiryType: { equals: parsed.data.enquiryType } },
          { createdAt: { greater_than_equal: since } },
        ],
      },
      limit: 1,
      overrideAccess: true,
    });

    if (duplicate.docs.length > 0) {
      const existingRef = duplicate.docs[0].referenceCode;
      return NextResponse.json(
        {
          error:
            "We already received a similar enquiry from this email in the last 24 hours.",
          referenceCode: existingRef,
        },
        { status: 409 }
      );
    }

    const now = new Date().toISOString();
    const referenceCode = generateReferenceCode();

    const created = await payload.create({
      collection: "enquiries",
      data: {
        referenceCode,
        name: parsed.data.name,
        email,
        organization: parsed.data.organization || undefined,
        region: parsed.data.region,
        enquiryType: parsed.data.enquiryType,
        message: parsed.data.message,
        consentGiven: true,
        consentTimestamp: now,
        status: "new",
      },
      overrideAccess: true,
    });

    return NextResponse.json(
      {
        success: true,
        referenceCode: created.referenceCode,
        message:
          "Thank you. Your enquiry has been logged and our team will respond shortly.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Enquiry submission error:", err);
    return NextResponse.json(
      {
        error:
          "Could not save your enquiry right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
