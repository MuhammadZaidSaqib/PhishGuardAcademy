import { NextRequest, NextResponse } from "next/server";
import { callOpenAI, isAiConfigured, parseJsonFromAi } from "@/lib/ai";
import { getLevelInfo } from "@/lib/training-levels";
import { QuizQuestion } from "@/lib/quiz-data";
import { quizQuestions } from "@/lib/quiz-data";

export async function POST(req: NextRequest) {
  let levelNum = 1;
  try {
    const body = await req.json();
    const {
      level = 1,
      preparation,
      chatSummary = "",
    }: {
      level?: number;
      preparation?: { title?: string; summary?: string; focusTopics?: string[] };
      chatSummary?: string;
    } = body;

    levelNum = Math.min(Math.max(1, Number(level)), 4);
    const info = getLevelInfo(levelNum);

    if (!isAiConfigured()) {
      return NextResponse.json({
        questions: getFallbackQuiz(levelNum),
        source: "fallback",
      });
    }

    const content = await callOpenAI(
      [
        {
          role: "system",
          content: `You create phishing awareness multiple-choice quizzes. Level: ${levelNum} (${info.name}). Respond ONLY with valid JSON.`,
        },
        {
          role: "user",
          content: `Generate exactly 5 quiz questions based on this training session.

Preparation title: ${preparation?.title ?? "Phishing awareness"}
Summary: ${preparation?.summary ?? info.description}
Topics: ${preparation?.focusTopics?.join(", ") ?? "general phishing"}
Discussion highlights: ${chatSummary || "General phishing concepts"}

JSON format:
{
  "questions": [
    {
      "id": 1,
      "question": "string",
      "options": ["A", "B", "C", "D"],
      "correctIndex": 0,
      "explanation": "string"
    }
  ]
}

Rules:
- correctIndex is 0-3 (index into options array)
- Exactly 4 options per question
- Difficulty matches ${info.name} level
- Scenarios should reflect the discussion topics
- No trick questions; one clearly best answer`,
        },
      ],
      { jsonMode: true, temperature: 0.5 }
    );

    const parsed = parseJsonFromAi<{ questions: QuizQuestion[] }>(content);
    const questions = normalizeQuestions(parsed.questions);

    if (questions.length < 3) {
      return NextResponse.json({
        questions: getFallbackQuiz(levelNum),
        source: "fallback",
      });
    }

    return NextResponse.json({ questions, source: "ai" });
  } catch (error) {
    console.error("[quiz]", error);
    return NextResponse.json({
      questions: getFallbackQuiz(levelNum),
      source: "fallback",
    });
  }
}

function normalizeQuestions(raw: QuizQuestion[]): QuizQuestion[] {
  return raw
    .slice(0, 5)
    .map((q, i) => ({
      id: i + 1,
      question: q.question || "Review this phishing scenario carefully.",
      options: (q.options?.length === 4
        ? q.options
        : ["Option A", "Option B", "Option C", "Option D"]) as string[],
      correctIndex: Math.min(Math.max(0, q.correctIndex ?? 0), 3),
      explanation: q.explanation || "Always verify through official channels.",
    }));
}

function getFallbackQuiz(level: number): QuizQuestion[] {
  const offset = (level - 1) % quizQuestions.length;
  return Array.from({ length: 5 }, (_, i) => {
    const src = quizQuestions[(offset + i) % quizQuestions.length];
    return { ...src, id: i + 1 };
  });
}
