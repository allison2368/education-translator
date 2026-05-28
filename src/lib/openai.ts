import OpenAI from "openai";
import {
  FIFTH_GRADER_SYSTEM_PROMPT,
  buildUserPrompt,
} from "@/lib/prompts";

function getOpenAIClient() {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

export interface ExplainRequest {
  topic: string;
}

export interface ExplainResult {
  success: boolean;
  content?: string;
  usage?: { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number };
  error?: string;
}

export async function explainTopic({
  topic,
}: ExplainRequest): Promise<ExplainResult> {
  if (!process.env.OPENAI_API_KEY) {
    return {
      success: false,
      error: "OpenAI API key is not configured. Add OPENAI_API_KEY to .env.local",
    };
  }

  try {
    const completion = await getOpenAIClient().chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: FIFTH_GRADER_SYSTEM_PROMPT },
        { role: "user", content: buildUserPrompt(topic) },
      ],
      max_tokens: 1200,
      temperature: 0.7,
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      return { success: false, error: "No explanation was generated. Please try again." };
    }

    return {
      success: true,
      content,
      usage: completion.usage,
    };
  } catch (error) {
    console.error("OpenAI API Error:", error);

    if (error instanceof OpenAI.APIError) {
      if (error.code === "insufficient_quota") {
        return {
          success: false,
          error:
            "Your OpenAI account has no remaining credits. Add a payment method at platform.openai.com → Settings → Billing, then try again.",
        };
      }
      if (error.status === 401) {
        return {
          success: false,
          error:
            "Invalid OpenAI API key. Check OPENAI_API_KEY in your .env.local file.",
        };
      }
      if (error.status === 429) {
        return {
          success: false,
          error: "Too many requests. Please wait a minute and try again.",
        };
      }
    }

    return {
      success: false,
      error: "Failed to generate explanation. Please try again in a moment.",
    };
  }
}
