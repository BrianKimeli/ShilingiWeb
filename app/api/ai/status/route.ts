import { NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";

export async function GET(request: Request) {
  try {
    const payload = await getPayload({ config });
    const { user } = await payload.auth({ headers: request.headers });
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const hasGemini = Boolean(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY);
  const hasOpenAI = Boolean(process.env.AI_API_KEY || process.env.OPENAI_API_KEY);

  if (hasGemini) {
    return NextResponse.json({
      configured: true,
      provider: "gemini",
      model: process.env.AI_MODEL || "gemini-3.5-flash-lite",
    });
  }

  if (hasOpenAI) {
    return NextResponse.json({
      configured: true,
      provider: "openai-compatible",
      model: process.env.AI_MODEL || "gpt-4o-mini",
    });
  }

  return NextResponse.json({
    configured: false,
    provider: null,
    model: null,
  });
}
