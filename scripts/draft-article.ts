import "dotenv/config";
import type { ArticleCategory } from "../lib/articles";
import { runBlogDraftGraph } from "../lib/ai/blog-graph";

const VALID_CATEGORIES: ArticleCategory[] = [
  "Tech",
  "Business",
  "Markets",
  "Wealth",
  "Policy",
  "Money",
];

function readArg(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag);
  if (idx >= 0 && idx + 1 < process.argv.length) {
    return process.argv[idx + 1];
  }
  return undefined;
}

async function main() {
  const topic = readArg("--topic");
  const categoryRaw = readArg("--category") || "Money";
  const angle = readArg("--angle");
  const writerSlug = readArg("--writer");
  const dryRun = process.argv.includes("--dry-run");

  if (!topic) {
    console.error(
      'Usage: npm run ai:draft -- --topic "Your topic" --category Money [--angle "..."] [--writer finesse] [--dry-run]'
    );
    process.exit(1);
  }

  const category = VALID_CATEGORIES.find(
    (c) => c.toLowerCase() === categoryRaw.toLowerCase()
  );
  if (!category) {
    console.error(`Invalid --category "${categoryRaw}". Use one of: ${VALID_CATEGORIES.join(", ")}`);
    process.exit(1);
  }

  if (!dryRun && !process.env.DATABASE_URL) {
    console.error("DATABASE_URL is not set. Pass --dry-run to preview without saving to Payload.");
    process.exit(1);
  }

  console.log(`Starting LangGraph editorial pipeline for "${topic}" (${category})...`);
  const result = await runBlogDraftGraph({
    topic,
    category,
    angle,
    writerSlug,
    saveToPayload: !dryRun,
  });

  console.log("\n=== Editorial Draft Result ===");
  console.log(`Title: ${result.title}`);
  console.log(`Slug: ${result.slug}`);
  console.log(`Deck: ${result.description}`);
  console.log(`Score: ${result.editorialScore}/10 (revisions: ${result.revisionCount})`);
  console.log(`Feedback: ${result.editorFeedback}`);
  console.log(`Sub-tags: ${result.subTags.join(", ")}`);

  if (dryRun) {
    console.log("\n--- Draft Content (dry-run) ---\n");
    console.log(result.draftContent);
  } else {
    console.log(`\nSaved draft in Payload CMS: ID=${result.savedArticleId}`);
    console.log(`Review in Admin: /admin/collections/articles/${result.savedArticleId}`);
  }

  process.exit(0);
}

main().catch((err) => {
  console.error("AI drafting failed:", err);
  process.exit(1);
});
