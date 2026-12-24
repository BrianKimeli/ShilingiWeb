import { NextResponse } from "next/server";
import { z } from "zod";
import { getPayload } from "payload";
import config from "@payload-config";

const SubscribeSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  source: z
    .enum(["morning-brief", "insider-modal", "article"])
    .optional()
    .default("morning-brief"),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const parsed = SubscribeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: "Newsletter database is not configured yet." },
      { status: 503 }
    );
  }

  const email = parsed.data.email.toLowerCase();

  try {
    const payload = await getPayload({ config });
    const existing = await payload.find({
      collection: "subscribers",
      where: { email: { equals: email } },
      limit: 1,
      overrideAccess: true,
    });

    if (existing.docs.length > 0) {
      const doc = existing.docs[0];
      if (doc.status === "active") {
        return NextResponse.json({
          success: true,
          alreadySubscribed: true,
          message: "You are already on The Shilingi Times email list.",
        });
      }

      await payload.update({
        collection: "subscribers",
        id: doc.id,
        data: {
          status: "active",
          source: parsed.data.source,
          subscribedAt: new Date().toISOString(),
        },
        overrideAccess: true,
      });

      return NextResponse.json({
        success: true,
        alreadySubscribed: false,
        message: "You are back on the list. We will email you when the briefing launches.",
      });
    }

    await payload.create({
      collection: "subscribers",
      data: {
        email,
        status: "active",
        source: parsed.data.source,
        subscribedAt: new Date().toISOString(),
      },
      overrideAccess: true,
    });

    return NextResponse.json({
      success: true,
      alreadySubscribed: false,
      message: "You are on the list. We will email you when the briefing launches.",
    });
  } catch (err) {
    console.error("Newsletter subscribe error:", err);
    return NextResponse.json(
      { error: "Could not save your subscription right now. Please try again." },
      { status: 500 }
    );
  }
}
