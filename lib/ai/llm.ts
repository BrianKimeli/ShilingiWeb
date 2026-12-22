import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatOpenAI } from "@langchain/openai";
import type { BaseChatModel } from "@langchain/core/language_models/chat_models";

export interface EditorialLLM {
  model: BaseChatModel;
  modelName: string;
}

/**
 * Provider factory supporting free-tier LLMs:
 * - Gemini (GEMINI_API_KEY / GOOGLE_API_KEY) -> gemini-3.5-flash-lite by default
 * - OpenAI-compatible (AI_API_KEY / OPENAI_API_KEY + optional AI_BASE_URL for Groq / OpenRouter / Cloudflare Workers AI)
 */
export function getEditorialLLM(temperature = 0.6): EditorialLLM {
  const geminiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (geminiKey) {
    const modelName = process.env.AI_MODEL || "gemini-3.5-flash-lite";
    return {
      model: new ChatGoogleGenerativeAI({
        apiKey: geminiKey,
        model: modelName,
        temperature,
      }),
      modelName,
    };
  }

  const openaiKey = process.env.AI_API_KEY || process.env.OPENAI_API_KEY;
  if (openaiKey) {
    const modelName = process.env.AI_MODEL || "gpt-4o-mini";
    const baseURL = process.env.AI_BASE_URL || undefined;
    return {
      model: new ChatOpenAI({
        apiKey: openaiKey,
        model: modelName,
        temperature,
        ...(baseURL ? { configuration: { baseURL } } : {}),
      }),
      modelName,
    };
  }

  throw new Error(
    "No AI provider configured. Set GEMINI_API_KEY (or GOOGLE_API_KEY) for Gemini, or AI_API_KEY (or OPENAI_API_KEY with optional AI_BASE_URL) for an OpenAI-compatible provider."
  );
}
