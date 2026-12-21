import { Annotation, END, START, StateGraph } from "@langchain/langgraph";
import { getPayload } from "payload";
import config from "@payload-config";
import type { ArticleCategory } from "@/lib/articles";
import { getEditorialLLM } from "./llm";

const CATEGORIES: ArticleCategory[] = [
  "Tech",
  "Business",
  "Markets",
  "Wealth",
  "Policy",
  "Money",
];

const MIN_DRAFT_WORDS = 750;

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function sanitizeHumanText(value: string): string {
  return value
    .replace(/\s*\u2014\s*/g, ", ")
    .replace(/\u2014/g, ", ")
    .replace(/,\s*,/g, ",")
    .replace(/\s+([,.;:!?])/g, "$1")
    .trim();
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function extractText(content: unknown): string {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (typeof part === "string") return part;
        if (part && typeof part === "object" && "text" in part) {
          return String((part as { text?: unknown }).text ?? "");
        }
        return "";
      })
      .join("");
  }
  return String(content ?? "");
}

function extractJsonObject<T>(raw: string, fallback: T): T {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(cleaned.slice(start, end + 1)) as T;
      } catch {
        return fallback;
      }
    }
    return fallback;
  }
}

export const EditorialState = Annotation.Root({
  topic: Annotation<string>,
  category: Annotation<ArticleCategory>,
  angle: Annotation<string>({
    reducer: (_curr, next) => next,
    default: () => "",
  }),
  writerSlug: Annotation<string>({
    reducer: (_curr, next) => next,
    default: () => "",
  }),
  saveToPayload: Annotation<boolean>({
    reducer: (_curr, next) => next,
    default: () => true,
  }),
  modelName: Annotation<string>({
    reducer: (_curr, next) => next,
    default: () => "",
  }),
  brief: Annotation<string>({
    reducer: (_curr, next) => next,
    default: () => "",
  }),
  title: Annotation<string>({
    reducer: (_curr, next) => next,
    default: () => "",
  }),
  slug: Annotation<string>({
    reducer: (_curr, next) => next,
    default: () => "",
  }),
  description: Annotation<string>({
    reducer: (_curr, next) => next,
    default: () => "",
  }),
  draftContent: Annotation<string>({
    reducer: (_curr, next) => next,
    default: () => "",
  }),
  subTags: Annotation<string[]>({
    reducer: (_curr, next) => next,
    default: () => [],
  }),
  editorialScore: Annotation<number>({
    reducer: (_curr, next) => next,
    default: () => 0,
  }),
  editorFeedback: Annotation<string>({
    reducer: (_curr, next) => next,
    default: () => "",
  }),
  revisionCount: Annotation<number>({
    reducer: (_curr, next) => next,
    default: () => 0,
  }),
  savedArticleId: Annotation<string>({
    reducer: (_curr, next) => next,
    default: () => "",
  }),
});

type StateType = typeof EditorialState.State;

async function strategistNode(state: StateType) {
  const { model, modelName } = getEditorialLLM(0.5);
  const prompt = `You are the Managing Editor at The Shilingi Times, East Africa's plain-spoken financial, business, markets, tech, and policy daily.

Create a concise, structured editorial brief in valid JSON (no markdown fences) for this article:
- Topic: ${state.topic}
- Beat/Category: ${state.category}
- Editorial Angle: ${state.angle || "Practical, grounded, and relevant to Kenyan and East African readers"}

Style rules:
- Write like a real human journalist. Never sound robotic or generic.
- NEVER use em dashes. Use commas, colons, periods, or parentheses instead.
- Avoid clichés such as "delve", "landscape", "tapestry", "in today's fast-paced world", or "game-changer".

Return JSON with this exact shape:
{
  "headline": "Sharp, specific, human headline (max 85 chars, no em dashes)",
  "deck": "Clear 1-2 sentence summary (max 200 chars, no em dashes)",
  "audience": "Who needs to read this and why now",
  "keyPoints": ["4 to 5 concrete sections/arguments with local context (e.g., KES, M-Pesa, SACCOs, MMFs, CBK, T-bills where relevant)"],
  "calloutIdea": "One practical tip or warning callout to include",
  "subTags": ["3 to 5 concise lowercase tags"]
}

Avoid fabricating fake statistics or inventing quotes. Flag where exact live figures should be verified by human editors.`;

  const res = await model.invoke(prompt);
  const text = extractText(res.content);
  const parsed = extractJsonObject<{
    headline?: string;
    deck?: string;
    audience?: string;
    keyPoints?: string[];
    calloutIdea?: string;
    subTags?: string[];
  }>(text, {});

  const title = sanitizeHumanText(parsed.headline?.trim() || state.topic);
  const description = sanitizeHumanText(
    parsed.deck?.trim() || `A practical breakdown of ${state.topic} for East African readers.`
  );
  const subTags = Array.isArray(parsed.subTags)
    ? parsed.subTags.map((t) => sanitizeHumanText(String(t)).toLowerCase()).filter(Boolean).slice(0, 6)
    : [state.category.toLowerCase()];

  const brief = sanitizeHumanText(
    [
      `Headline: ${title}`,
      `Deck: ${description}`,
      parsed.audience ? `Audience: ${parsed.audience}` : "",
      Array.isArray(parsed.keyPoints) && parsed.keyPoints.length
        ? `Key Points:\n${parsed.keyPoints.map((p) => `- ${p}`).join("\n")}`
        : "",
      parsed.calloutIdea ? `Callout Idea: ${parsed.calloutIdea}` : "",
    ]
      .filter(Boolean)
      .join("\n\n")
  );

  return {
    modelName,
    title,
    slug: slugify(title),
    description,
    subTags,
    brief,
  };
}

async function writerNode(state: StateType) {
  const { model, modelName } = getEditorialLLM(0.7);
  const isRevision = state.revisionCount > 0 && Boolean(state.draftContent);

  const prompt = isRevision
    ? `You are a senior columnist at The Shilingi Times. Revise the draft below to address every piece of editor feedback.

Brief:
${state.brief}

Current Title: ${state.title}
Current Deck: ${state.description}

Current Draft:
${state.draftContent}

Editor Feedback (Score ${state.editorialScore}/10):
${state.editorFeedback}

Strict writing and formatting rules:
- Target length: 900 to 1,200 words (minimum ${MIN_DRAFT_WORDS} words).
- Output ONLY the full revised Markdown article body (no YAML frontmatter, no title H1).
- NEVER use em dashes. Use commas, periods, colons, or parentheses instead.
- Sound like a sharp, experienced human journalist talking straight to a friend who cares about money.
- Never use AI clichés: avoid "delve", "landscape", "tapestry", "navigate", "realm", "game-changer", "in today's fast-paced world", "it's not just X, it's Y".
- Vary sentence length. Keep paragraphs short (2 to 4 sentences).
- Use ## and ### headings, bullet or numbered lists where helpful, and 2 callout blocks using exact syntax:
  > [!NOTE]
  > **Label:** ...
  (supported types: NOTE, TIP, WARNING)
- Do not fabricate exact live rates, statistics, or fake quotes. Mark "[VERIFY: ...]" where a human editor should drop in a live figure.`
    : `You are a senior columnist at The Shilingi Times, East Africa's plain-spoken financial, business, tech, and policy daily.

Write a full, genuinely useful article (900 to 1,200 words, minimum ${MIN_DRAFT_WORDS} words) from this brief:
${state.brief}

Category: ${state.category}

Strict writing and formatting rules:
- Output ONLY the Markdown article body (no YAML frontmatter, no title H1).
- Open with a relatable, grounded 2-paragraph hook from everyday Kenyan or East African money and business life.
- NEVER use em dashes anywhere in the text. Use commas, periods, colons, or parentheses instead.
- Write naturally like a real human columnist. Avoid corporate jargon and AI clichés ("delve", "landscape", "tapestry", "game-changer", "unlock", "in today's fast-paced world", "it's not just X, it's Y").
- Keep paragraphs concise (2 to 4 sentences), easy to scan on a phone.
- Use ## and ### headings for clear sections.
- Include 2 to 3 callout blocks using exact syntax:
  > [!NOTE]
  > **The Short Version:** ...
  > [!TIP]
  > **Practical Move:** ...
  > [!WARNING]
  > **Watch Out:** ...
- Include concrete steps, a small Markdown table if comparing options helps, and a clear, memorable closing paragraph.
- Never fabricate live statistics or fake quotes. Use "[VERIFY: ...]" tags where a human editor should insert up-to-date numbers.`;

  const res = await model.invoke(prompt);
  const draftContent = sanitizeHumanText(extractText(res.content));

  return {
    modelName: state.modelName || modelName,
    draftContent,
    revisionCount: state.revisionCount + 1,
  };
}

async function editorNode(state: StateType) {
  const { model } = getEditorialLLM(0.2);
  const wordCount = countWords(state.draftContent);
  const hasEmDash = state.draftContent.includes("\u2014") || state.title.includes("\u2014");

  const prompt = `You are the Senior Copy and Standards Editor at The Shilingi Times.
Review this draft critically and return ONLY valid JSON (no markdown fences).

Title: ${state.title}
Category: ${state.category}
Deck: ${state.description}
Word Count: ${wordCount} (target: 900 to 1,200, minimum: ${MIN_DRAFT_WORDS})
Contains em dashes: ${hasEmDash ? "YES (must fix)" : "NO"}

Draft:
${state.draftContent}

Score 1 to 10 based on:
1. Natural human voice (deduct points for robotic tone, throat-clearing intros, or clichés like "delve", "landscape", "tapestry", "game-changer", "it's not just X, it's Y")
2. Length and depth (deduct at least 2 points if under ${MIN_DRAFT_WORDS} words)
3. Zero em dashes (deduct points if any em dash appears)
4. Practical value and natural East African / Kenyan context
5. Clean structure (##/### headings, short readable paragraphs, proper [!NOTE]/[!TIP]/[!WARNING] callouts)
6. Honesty (no fabricated live stats or fake quotes)

Return JSON with this exact shape (no em dashes in feedback):
{
  "score": 8,
  "feedback": "Concise, actionable feedback covering strengths and exact improvements needed."
}`;

  const res = await model.invoke(prompt);
  const text = extractText(res.content);
  const parsed = extractJsonObject<{ score?: number; feedback?: string }>(text, {
    score: 7,
    feedback: "Editor review returned unstructured output. Please review manually in Payload Admin.",
  });

  let score = Math.max(1, Math.min(10, Number(parsed.score) || 7));
  if (wordCount < MIN_DRAFT_WORDS) {
    score = Math.min(score, 6);
  }
  const feedback = sanitizeHumanText(
    parsed.feedback?.trim() || "Ready for human review."
  );

  return {
    editorialScore: score,
    editorFeedback: feedback,
  };
}

async function publisherNode(state: StateType) {
  if (!state.saveToPayload) {
    return { savedArticleId: "" };
  }

  const payload = await getPayload({ config });

  let writerId: number | undefined;
  if (state.writerSlug) {
    const writerLookup = await payload.find({
      collection: "writers",
      where: { slug: { equals: state.writerSlug } },
      limit: 1,
    });
    writerId = writerLookup.docs[0]?.id;
  }

  const cleanTitle = sanitizeHumanText(state.title);
  const cleanDescription = sanitizeHumanText(state.description);
  const cleanContent = sanitizeHumanText(state.draftContent);
  const words = countWords(cleanContent);

  const baseSlug = state.slug || slugify(cleanTitle);
  let uniqueSlug = baseSlug;
  const existing = await payload.find({
    collection: "articles",
    where: { slug: { equals: baseSlug } },
    draft: true,
    limit: 1,
  });
  if (existing.docs.length > 0) {
    uniqueSlug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
  }

  const category = CATEGORIES.includes(state.category) ? state.category : "Money";

  const created = await payload.create({
    collection: "articles",
    draft: true,
    data: {
      title: cleanTitle,
      slug: uniqueSlug,
      description: cleanDescription,
      content: cleanContent,
      category,
      ...(writerId ? { writer: writerId } : {}),
      authorName: writerId ? undefined : "The Shilingi Times Editorial Desk",
      publishedDate: new Date().toISOString(),
      wordCount: words,
      readTimeMinutes: Math.max(1, Math.ceil(words / 220)),
      subTags: state.subTags.map((tag) => ({ tag })),
      editorialStatus: "ai_draft",
      _status: "draft",
      aiMetadata: {
        generatedByAI: true,
        model: state.modelName,
        promptTopic: state.topic,
        editorialScore: state.editorialScore,
        editorFeedback: sanitizeHumanText(state.editorFeedback),
      },
    },
  });

  return {
    title: cleanTitle,
    description: cleanDescription,
    draftContent: cleanContent,
    slug: uniqueSlug,
    savedArticleId: String(created.id),
  };
}

function shouldRevise(state: StateType): "writer" | "publisher" {
  if (state.editorialScore < 8 && state.revisionCount < 2) {
    return "writer";
  }
  return "publisher";
}

const workflow = new StateGraph(EditorialState)
  .addNode("strategist", strategistNode)
  .addNode("writer", writerNode)
  .addNode("editor", editorNode)
  .addNode("publisher", publisherNode)
  .addEdge(START, "strategist")
  .addEdge("strategist", "writer")
  .addEdge("writer", "editor")
  .addConditionalEdges("editor", shouldRevise, {
    writer: "writer",
    publisher: "publisher",
  })
  .addEdge("publisher", END);

export const blogDraftGraph = workflow.compile();

export interface RunBlogDraftInput {
  topic: string;
  category: ArticleCategory;
  angle?: string;
  writerSlug?: string;
  saveToPayload?: boolean;
}

export async function runBlogDraftGraph(input: RunBlogDraftInput) {
  return blogDraftGraph.invoke({
    topic: input.topic,
    category: input.category,
    angle: input.angle || "",
    writerSlug: input.writerSlug || "",
    saveToPayload: input.saveToPayload ?? true,
  });
}
