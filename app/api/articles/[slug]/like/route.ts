import { NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function POST(_request: Request, context: RouteContext) {
  const { slug } = await context.params;
  if (!slug) {
    return NextResponse.json({ error: "Article slug is required." }, { status: 400 });
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 }
    );
  }

  try {
    const payload = await getPayload({ config });
    const found = await payload.find({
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

    if (found.docs.length === 0) {
      return NextResponse.json({ error: "Article not found." }, { status: 404 });
    }

    const article = found.docs[0];
    const nextCount = (Number(article.likesCount) || 0) + 1;

    await payload.update({
      collection: "articles",
      id: article.id,
      data: {
        likesCount: nextCount,
      },
      overrideAccess: true,
    });

    return NextResponse.json({
      success: true,
      likesCount: nextCount,
    });
  } catch (err) {
    console.error(`Like increment failed for "${slug}":`, err);
    return NextResponse.json(
      { error: "Could not record your reaction right now." },
      { status: 500 }
    );
  }
}
