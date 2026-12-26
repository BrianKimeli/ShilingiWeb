import { NextResponse } from "next/server";
import { getPayload, type Where } from "payload";
import config from "@payload-config";
import {
  ENQUIRY_REGION_VALUES,
  ENQUIRY_STATUS_VALUES,
  serializeEnquiriesCsv,
} from "@/lib/enquiries";

function hasAuthCredentials(headers: Headers): boolean {
  const cookie = headers.get("cookie") || "";
  const auth = headers.get("authorization") || "";
  return cookie.includes("payload-token=") || auth.trim().length > 0;
}

export async function GET(request: Request) {
  if (!hasAuthCredentials(request.headers)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 }
    );
  }

  try {
    const payload = await getPayload({ config });
    const { user } = await payload.auth({ headers: request.headers });

    if (!user) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    if (user.role !== "admin" && user.role !== "editor") {
      return NextResponse.json({ error: "Forbidden." }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const statusParam = searchParams.get("status");
    const regionParam = searchParams.get("region");

    const conditions: Where[] = [];
    const activeFilters: Record<string, string> = {};

    if (
      statusParam &&
      (ENQUIRY_STATUS_VALUES as readonly string[]).includes(statusParam)
    ) {
      conditions.push({ status: { equals: statusParam } });
      activeFilters.status = statusParam;
    }

    if (
      regionParam &&
      (ENQUIRY_REGION_VALUES as readonly string[]).includes(regionParam)
    ) {
      conditions.push({ region: { equals: regionParam } });
      activeFilters.region = regionParam;
    }

    const where: Where | undefined =
      conditions.length > 0 ? { and: conditions } : undefined;

    const result = await payload.find({
      collection: "enquiries",
      where,
      depth: 1,
      limit: 5000,
      sort: "-createdAt",
      overrideAccess: true,
    });

    const csv = serializeEnquiriesCsv(
      result.docs.map((doc) => {
        const ownerObj =
          doc.owner && typeof doc.owner === "object"
            ? (doc.owner as { name?: string | null; email?: string | null })
            : null;
        return {
          referenceCode: doc.referenceCode,
          createdAt: doc.createdAt,
          status: doc.status,
          enquiryType: doc.enquiryType,
          region: doc.region,
          name: doc.name,
          email: doc.email,
          organization: doc.organization,
          owner: ownerObj ? ownerObj.name || ownerObj.email || "" : "",
          message: doc.message,
          consentGiven: Boolean(doc.consentGiven),
          consentTimestamp: doc.consentTimestamp,
        };
      })
    );

    await payload.create({
      collection: "enquiry-exports",
      data: {
        exportedAt: new Date().toISOString(),
        actor: user.id,
        actorEmail: user.email,
        rowCount: result.docs.length,
        filters:
          Object.keys(activeFilters).length > 0
            ? JSON.stringify(activeFilters)
            : "all",
      },
      overrideAccess: true,
    });

    const dateStamp = new Date().toISOString().slice(0, 10);
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="shilingi-enquiries-${dateStamp}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Enquiry CSV export failed:", err);
    return NextResponse.json(
      { error: "Could not export enquiries right now." },
      { status: 500 }
    );
  }
}
