import { NextRequest, NextResponse } from "next/server";
import { callOpenAI, isAiConfigured, parseJsonFromAi } from "@/lib/ai";
import { getLevelInfo } from "@/lib/training-levels";
import { getFallbackPreparation, PreparationContent } from "@/lib/preparation-fallback";

export async function POST(req: NextRequest) {
  let levelNum = 1;
  try {
    const { level = 1 } = await req.json();
    levelNum = Math.min(Math.max(1, Number(level)), 4);
    const info = getLevelInfo(levelNum);

    if (!isAiConfigured()) {
      return NextResponse.json(getFallbackPreparation(levelNum));
    }

    const content = await callOpenAI(
      [
        {
          role: "system",
          content: `You are a cybersecurity training expert for PhishGuard Academy. Generate preparation material for phishing awareness training at level ${levelNum} (${info.name}: ${info.description}). Respond ONLY with valid JSON.`,
        },
        {
          role: "user",
          content: `Create preparation content as JSON with this exact shape:
{
  "title": "string",
  "summary": "string (2-3 sentences)",
  "keyPoints": ["string", "string", "string", "string"],
  "focusTopics": ["string", "string", "string"],
  "estimatedMinutes": number,
  "discussionPrompts": ["string", "string"]
}
Difficulty: ${info.name}. Be practical and workplace-focused.`,
        },
      ],
      { jsonMode: true, temperature: 0.6 }
    );

    const parsed = parseJsonFromAi<PreparationContent>(content);
    return NextResponse.json({
      title: parsed.title ?? `${info.name} Preparation`,
      summary: parsed.summary ?? info.description,
      keyPoints: parsed.keyPoints?.slice(0, 6) ?? [],
      focusTopics: parsed.focusTopics?.slice(0, 5) ?? [],
      estimatedMinutes: parsed.estimatedMinutes ?? 5,
      discussionPrompts: parsed.discussionPrompts?.slice(0, 4) ?? [],
    });
  } catch (error) {
    console.error("[preparation]", error);
    return NextResponse.json(getFallbackPreparation(levelNum));
  }
}
