"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  MessageSquare,
  HelpCircle,
  Trophy,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { PreparationCard } from "@/components/preparation-card";
import { TrainingChatbot } from "@/components/training-chatbot";
import { QuizCard } from "@/components/quiz-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTrainingLevel } from "@/hooks/use-training-level";
import { getLevelInfo, MAX_LEVEL } from "@/lib/training-levels";
import { PreparationContent } from "@/lib/preparation-fallback";
import { QuizQuestion } from "@/lib/quiz-data";
import { toast } from "sonner";

type Step = "preparation" | "discussion" | "quiz";

const steps: { id: Step; label: string; icon: typeof BookOpen }[] = [
  { id: "preparation", label: "Preparation", icon: BookOpen },
  { id: "discussion", label: "Discussion", icon: MessageSquare },
  { id: "quiz", label: "AI Quiz", icon: HelpCircle },
];

export function AiTrainingFlow() {
  const { level, levelUp, mounted, maxLevel } = useTrainingLevel();
  const [step, setStep] = useState<Step>("preparation");
  const [preparation, setPreparation] = useState<PreparationContent | null>(null);
  const [prepLoading, setPrepLoading] = useState(true);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizKey, setQuizKey] = useState(0);

  const levelInfo = getLevelInfo(level);

  const loadPreparation = useCallback(async () => {
    setPrepLoading(true);
    try {
      const res = await fetch("/api/ai/preparation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ level }),
      });
      const data = await res.json();
      setPreparation(data);
    } catch {
      toast.error("Failed to load preparation");
    } finally {
      setPrepLoading(false);
    }
  }, [level]);

  useEffect(() => {
    if (mounted) loadPreparation();
  }, [mounted, loadPreparation]);

  const handleStartQuiz = async (chatSummary: string) => {
    setQuizLoading(true);
    try {
      const res = await fetch("/api/ai/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          level,
          preparation,
          chatSummary,
        }),
      });
      const data = await res.json();
      setQuizQuestions(data.questions ?? []);
      setQuizKey((k) => k + 1);
      setStep("quiz");
      if (data.source === "ai") {
        toast.success("AI generated your personalized quiz!");
      } else {
        toast.info("Using practice quiz (add OPENAI_API_KEY for AI quizzes)");
      }
    } catch {
      toast.error("Failed to generate quiz");
    } finally {
      setQuizLoading(false);
    }
  };

  const handleQuizComplete = (result: {
    score: number;
    total: number;
    perfect: boolean;
  }) => {
    if (!result.perfect) return;

    if (level < maxLevel) {
      const nextLevel = level + 1;
      levelUp();
      toast.success(`Perfect score! You've advanced to Level ${nextLevel}!`, {
        duration: 5000,
      });
      // Next session will load harder preparation automatically
    } else {
      toast.success("Perfect score! You've mastered all levels!", {
        duration: 5000,
      });
    }
  };

  const restartFlow = () => {
    setStep("preparation");
    setQuizQuestions([]);
    loadPreparation();
  };

  if (!mounted) return null;

  return (
    <div className="space-y-8">
      {/* Level + step indicator */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 max-w-3xl mx-auto">
        <Badge variant="outline" className={`w-fit ${levelInfo.color} text-base px-4 py-1`}>
          <Sparkles className="h-4 w-4 mr-2" />
          Level {level} — {levelInfo.name}
        </Badge>
        <div className="flex gap-2">
          {steps.map((s, i) => {
            const active = step === s.id;
            const done =
              (s.id === "preparation" && step !== "preparation") ||
              (s.id === "discussion" && step === "quiz");
            return (
              <div
                key={s.id}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all ${
                  active
                    ? "bg-accent text-[#5c5740] border border-brand-dark/40 dark:bg-brand/20 dark:text-brand dark:border-brand/30"
                    : done
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-cyber-green/10 dark:text-cyber-green dark:border-transparent"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                <s.icon className="h-3.5 w-3.5" />
                {s.label}
                {i < steps.length - 1 && (
                  <span className="hidden sm:inline text-muted-foreground ml-1">→</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-center text-sm text-muted-foreground max-w-xl mx-auto">
        {level < maxLevel
          ? "Score 100% on the AI quiz to unlock the next level."
          : "You're at max level — keep perfect scores to stay sharp!"}
      </p>

      {step === "preparation" && (
        <PreparationCard
          content={preparation}
          level={level}
          loading={prepLoading}
          onContinue={() => setStep("discussion")}
        />
      )}

      {step === "discussion" && preparation && (
        <TrainingChatbot
          level={level}
          preparation={preparation}
          onStartQuiz={handleStartQuiz}
          quizLoading={quizLoading}
        />
      )}

      {step === "quiz" && quizQuestions.length > 0 && (
        <div className="space-y-6">
          <div className="text-center">
            <Badge variant="outline" className="mb-2">
              AI-Generated • Level {level}
            </Badge>
          </div>
          <QuizCard
            key={quizKey}
            questions={quizQuestions}
            level={level}
            onComplete={handleQuizComplete}
          />
          <div className="flex justify-center gap-4">
            <Button variant="glass" onClick={() => setStep("discussion")}>
              Back to Discussion
            </Button>
            <Button variant="outline" onClick={restartFlow}>
              <RotateCcw className="h-4 w-4 mr-2" />
              New Session
            </Button>
          </div>
        </div>
      )}

      {step === "quiz" && quizQuestions.length === 0 && !quizLoading && (
        <div className="text-center glass-card p-8 max-w-md mx-auto">
          <p className="text-muted-foreground mb-4">No quiz loaded yet.</p>
          <Button variant="cyber" onClick={() => setStep("discussion")}>
            Return to Discussion
          </Button>
        </div>
      )}
    </div>
  );
}
