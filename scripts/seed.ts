import "dotenv/config";
import { getPayload } from "payload";
import config from "../payload.config";
import { articles } from "../lib/articles";
import { writers } from "../lib/writers";

async function seed() {
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is not set. Aborting seed.");
    process.exit(1);
  }

  const shouldUpdate = process.argv.includes("--update");
  const payload = await getPayload({ config });
  const writerIdBySlug = new Map<string, number>();

  console.log("Seeding writers...");
  for (const writer of writers) {
    const existing = await payload.find({
      collection: "writers",
      where: { slug: { equals: writer.slug } },
      limit: 1,
    });

    if (existing.docs.length > 0) {
      writerIdBySlug.set(writer.slug, existing.docs[0].id);
      if (shouldUpdate) {
        await payload.update({
          collection: "writers",
          id: existing.docs[0].id,
          data: {
            name: writer.name,
            role: writer.role,
            bio: writer.bio,
            avatarUrl: writer.avatarUrl,
            twitter: writer.twitter,
            linkedin: writer.linkedin,
            featured: Boolean(writer.featured),
          },
        });
        console.log(`  [updated] writer ${writer.slug}`);
      } else {
        console.log(`  [skip] writer ${writer.slug}`);
      }
      continue;
    }

    const created = await payload.create({
      collection: "writers",
      data: {
        slug: writer.slug,
        name: writer.name,
        role: writer.role,
        bio: writer.bio,
        avatarUrl: writer.avatarUrl,
        twitter: writer.twitter,
        linkedin: writer.linkedin,
        featured: Boolean(writer.featured),
      },
    });
    writerIdBySlug.set(writer.slug, created.id);
    console.log(`  [created] writer ${writer.slug}`);
  }

  console.log("Seeding articles...");
  for (const article of articles) {
    const existing = await payload.find({
      collection: "articles",
      where: { slug: { equals: article.slug } },
      draft: true,
      limit: 1,
    });

    const writerId = writerIdBySlug.get(article.writerId);
    const parsedDate = new Date(article.date);
    const publishedDate = Number.isNaN(parsedDate.getTime())
      ? new Date().toISOString()
      : parsedDate.toISOString();

    if (existing.docs.length > 0) {
      if (shouldUpdate) {
        await payload.update({
          collection: "articles",
          id: existing.docs[0].id,
          data: {
            title: article.title,
            description: article.description,
            content: article.content,
            category: article.category,
            ...(writerId ? { writer: writerId } : {}),
            authorName: article.author,
            subTags: (article.subTags || []).map((tag) => ({ tag })),
            editorialStatus: "published",
            _status: "published",
          },
        });
        console.log(`  [updated] article ${article.slug}`);
      } else {
        console.log(`  [skip] article ${article.slug}`);
      }
      continue;
    }

    await payload.create({
      collection: "articles",
      data: {
        title: article.title,
        slug: article.slug,
        description: article.description,
        content: article.content,
        category: article.category,
        ...(writerId ? { writer: writerId } : {}),
        authorName: article.author,
        coverImageUrl: article.coverImage,
        publishedDate,
        featured: Boolean(article.featured),
        trending: Boolean(article.trending),
        isPremium: Boolean(article.isPremium),
        likesCount: article.likesCount ?? 0,
        subTags: (article.subTags || []).map((tag) => ({ tag })),
        editorialStatus: "published",
        _status: "published",
      },
    });
    console.log(`  [created] article ${article.slug}`);
  }

  console.log("Seed complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
