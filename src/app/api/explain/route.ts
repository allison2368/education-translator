import { NextRequest, NextResponse } from "next/server";
import { explainTopic } from "@/lib/openai";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const topic = typeof body.topic === "string" ? body.topic.trim() : "";

    if (!topic) {
      return NextResponse.json(
        { error: "Please enter a topic to explain." },
        { status: 400 }
      );
    }

    if (topic.length > 500) {
      return NextResponse.json(
        { error: "Topic is too long. Please keep it under 500 characters." },
        { status: 400 }
      );
    }

    const result = await explainTopic({ topic });

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }

    return NextResponse.json({
      content: result.content,
      usage: result.usage,
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
