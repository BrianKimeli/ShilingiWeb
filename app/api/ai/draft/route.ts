import { NextResponse } from "next/server";
import { z } from "zod";
import { getPayload } from "payload";
import config from "@payload-config";
import { runBlogDraftGraph } from "@/lib/ai/blog-graph";

const DraftRequestSchema = z.object({
  topic: z.string().min(5, "Topic must be at least 5 characters"),
  category: z.enum(["Tech", "Business", "Markets", "Wealth", "Policy", "Money"]),
  angle: z.string().optional(),
  writerSlug: z.string().optional(),
  saveToPayload: z.boolean().optional().default(true),
});

async function isAuthorized(request: Request): Promise<boolean> {
  const secret = process.env.AI_DRAFT_SECRET;
  const authHeader = request.headers.get("authorization");
  if (secret && authHeader === `Bearer ${secret}`) {
    return true;
  }

  try {
    const payload = await getPayload({ config });
    const { user } = await payload.auth({ headers: request.headers });
    if (
      user &&
      (user.role === "admin" || user.role === "editor" || user.role === "ai-agent")
    ) {
      return true;
    }
  } catch {
    return false;
  }

  return false;
}

export async function POST(request: Request) {
  const authorized = await isAuthorized(request);
  if (!authorized) {
    return NextResponse.json(
      { error: "Unauthorized. Provide a valid AI_DRAFT_SECRET bearer token or authenticated Payload session." },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const parsed = DraftRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const result = await runBlogDraftGraph(parsed.data);
    return NextResponse.json({
      success: true,
      articleId: result.savedArticleId || null,
      slug: result.slug,
      title: result.title,
      editorialScore: result.editorialScore,
      revisionCount: result.revisionCount,
      editorFeedback: result.editorFeedback,
      adminUrl: result.savedArticleId
        ? `/admin/collections/articles/${result.savedArticleId}`
        : null,
    });
  } catch (err) {
    console.error("AI draft pipeline failed:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to generate draft." },
      { status: 500 }
    );
  }
}
