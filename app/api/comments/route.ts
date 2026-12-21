import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getPayload } from "payload";
import config from "@payload-config";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_COMMENTS_PER_WINDOW = 5;
const MAX_URLS_IN_COMMENT = 2;

const rateLimitStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= MAX_COMMENTS_PER_WINDOW) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function countUrls(text: string): number {
  const matches = text.match(/(?:https?:\/\/|www\.)\S+/gi);
  return matches ? matches.length : 0;
}

const CommentSchema = z.object({
  slug: z.string().min(1),
  authorName: z.string().trim().min(2, "Please enter your name.").max(80),
  authorEmail: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  body: z
    .string()
    .trim()
    .min(5, "Comment must be at least 5 characters.")
    .max(1500, "Comment cannot exceed 1,500 characters."),
  website: z.string().optional(),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ error: "Query param 'slug' is required." }, { status: 400 });
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ comments: [] });
  }

  try {
    const payload = await getPayload({ config });
    const articleRes = await payload.find({
      collection: "articles",
      where: {
        and: [
          { slug: { equals: slug } },
          { _status: { equals: "published" } },
        ],
      },
      limit: 1,
      overrideAccess: true,
    });

    if (articleRes.docs.length === 0) {
      return NextResponse.json({ comments: [] });
    }

    const articleId = articleRes.docs[0].id;
    const commentsRes = await payload.find({
      collection: "comments",
      where: {
        and: [
          { article: { equals: articleId } },
          { status: { equals: "approved" } },
        ],
      },
      sort: "-createdAt",
      limit: 50,
      overrideAccess: true,
    });

    const comments = commentsRes.docs.map((doc) => ({
      id: String(doc.id),
      authorName: doc.authorName,
      body: doc.body,
      createdAt: doc.createdAt,
    }));

    return NextResponse.json({ comments });
  } catch (err) {
    console.error("Error fetching comments:", err);
    return NextResponse.json({ comments: [] });
  }
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const parsed = CommentSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Please check your comment details." },
      { status: 400 }
    );
  }

  // Silently accept honeypot bot submissions
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({
      success: true,
      message: "Comment posted.",
    });
  }

  if (countUrls(parsed.data.body) > MAX_URLS_IN_COMMENT) {
    return NextResponse.json(
      { error: "Comments cannot contain more than 2 links." },
      { status: 400 }
    );
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "You have posted several comments recently. Please wait a few minutes and try again." },
      { status: 429 }
    );
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: "Comments database is not configured yet." },
      { status: 503 }
    );
  }

  try {
    const payload = await getPayload({ config });
    const articleRes = await payload.find({
      collection: "articles",
      where: {
        and: [
          { slug: { equals: parsed.data.slug } },
          { _status: { equals: "published" } },
        ],
      },
      limit: 1,
      overrideAccess: true,
    });

    if (articleRes.docs.length === 0) {
      return NextResponse.json({ error: "Article not found." }, { status: 404 });
    }

    const created = await payload.create({
      collection: "comments",
      data: {
        article: articleRes.docs[0].id,
        authorName: parsed.data.authorName,
        ...(parsed.data.authorEmail ? { authorEmail: parsed.data.authorEmail } : {}),
        body: parsed.data.body,
        status: "approved",
      },
      overrideAccess: true,
    });

    try {
      revalidatePath(`/times/${parsed.data.slug}`);
    } catch {
      // ignore outside Next.js request context
    }

    return NextResponse.json({
      success: true,
      message: "Comment posted.",
      comment: {
        id: String(created.id),
        authorName: created.authorName,
        body: created.body,
        createdAt: created.createdAt,
      },
    });
  } catch (err) {
    console.error("Comment submission error:", err);
    return NextResponse.json(
      { error: "Could not submit your comment right now. Please try again." },
      { status: 500 }
    );
  }
}
