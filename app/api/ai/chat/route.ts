import { NextRequest, NextResponse } from "next/server";
import { callOpenAI, isAiConfigured, ChatMessage } from "@/lib/ai";
import { getLevelInfo } from "@/lib/training-levels";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      message,
      level = 1,
      preparation,
      history = [],
    }: {
      message: string;
      level?: number;
      preparation?: { title?: string; summary?: string; focusTopics?: string[] };
      history?: { role: "user" | "assistant"; content: string }[];
    } = body;

    if (!message?.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const levelNum = Math.min(Math.max(1, Number(level)), 4);
    const info = getLevelInfo(levelNum);

    if (!isAiConfigured()) {
      return NextResponse.json({
        reply: getOfflineReply(message, levelNum, preparation),
      });
    }

    const systemPrompt = `You are PhishGuard AI, a friendly cybersecurity coach helping users prepare for a phishing quiz.

Current training level: ${levelNum} — ${info.name} (${info.description})
${preparation?.title ? `Today's topic: ${preparation.title}` : ""}
${preparation?.summary ? `Summary: ${preparation.summary}` : ""}
${preparation?.focusTopics?.length ? `Focus: ${preparation.focusTopics.join(", ")}` : ""}

Rules:
- Keep replies concise (2-4 short paragraphs max)
- Use examples and ask reflective questions
- Do NOT give quiz answers directly
- Encourage safe habits: verify senders, avoid urgent links, report phishing
- Match difficulty to ${info.name} level`;

    const messages: ChatMessage[] = [
      { role: "system", content: systemPrompt },
      ...history.slice(-10).map((h) => ({
        role: h.role as "user" | "assistant",
        content: h.content,
      })),
      { role: "user", content: message },
    ];

    const reply = await callOpenAI(messages, { temperature: 0.75 });
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("[chat]", error);
    return NextResponse.json(
      { error: "Failed to get AI response. Check OPENAI_API_KEY." },
      { status: 500 }
    );
  }
}

function getOfflineReply(
  message: string,
  level: number,
  preparation?: { title?: string }
): string {
  const topic = preparation?.title ?? "phishing awareness";
  return `Great question about "${message.slice(0, 80)}". At Level ${level}, focus on ${topic}: always verify senders through official channels, never share MFA codes, and report suspicious emails to your security team. (Connect OPENAI_API_KEY for live AI coaching.)`;
}
