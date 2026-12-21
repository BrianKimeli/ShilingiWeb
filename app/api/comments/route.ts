import { NextResponse } from "next/server";
import { z } from "zod";
import { getPayload } from "payload";
import config from "@payload-config";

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
  website: z.string().optional(), // Honeypot field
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
      message: "Thanks! Your comment has been submitted for editorial review.",
    });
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

    await payload.create({
      collection: "comments",
      data: {
        article: articleRes.docs[0].id,
        authorName: parsed.data.authorName,
        ...(parsed.data.authorEmail ? { authorEmail: parsed.data.authorEmail } : {}),
        body: parsed.data.body,
        status: "pending",
      },
      overrideAccess: true,
    });

    return NextResponse.json({
      success: true,
      message: "Thanks! Your comment has been submitted for editorial review.",
    });
  } catch (err) {
    console.error("Comment submission error:", err);
    return NextResponse.json(
      { error: "Could not submit your comment right now. Please try again." },
      { status: 500 }
    );
  }
}
