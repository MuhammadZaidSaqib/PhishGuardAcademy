"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, ChevronRight, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { QuizQuestion } from "@/lib/quiz-data";
import { cn } from "@/lib/utils";

interface QuizCardProps {
  questions: QuizQuestion[];
  level?: number;
  onComplete?: (result: {
    score: number;
    total: number;
    perfect: boolean;
  }) => void;
}

export function QuizCard({ questions, level, onComplete }: QuizCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [finished, setFinished] = useState(false);
  const [completionHandled, setCompletionHandled] = useState(false);

  const current = questions[currentIndex];
  const progress =
    ((currentIndex + (showFeedback ? 1 : 0)) / questions.length) * 100;

  const handleSelect = (index: number) => {
    if (showFeedback) return;
    setSelectedIndex(index);
    setShowFeedback(true);
    if (index === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const finishQuiz = (finalScore: number) => {
    setFinished(true);
    if (!completionHandled && onComplete) {
      onComplete({
        score: finalScore,
        total: questions.length,
        perfect: finalScore === questions.length,
      });
      setCompletionHandled(true);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setSelectedIndex(null);
      setShowFeedback(false);
    } else {
      finishQuiz(score);
    }
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    const perfect = score === questions.length;

    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-card text-center max-w-lg mx-auto cyber-border-glow"
      >
        <div className="text-6xl mb-4">
          {perfect ? "🏆" : pct >= 80 ? "🛡️" : pct >= 60 ? "📚" : "💪"}
        </div>
        <h2 className="text-2xl font-bold mb-2">Quiz Complete!</h2>
        {level && (
          <Badge variant="outline" className="mb-3">
            Level {level}
          </Badge>
        )}
        <p className="text-4xl font-bold cyber-text-gradient mb-2">
          {score}/{questions.length}
        </p>
        <p className="text-muted-foreground mb-4">
          You scored {pct}% —{" "}
          {perfect
            ? "Perfect! You can advance to the next level."
            : pct >= 80
              ? "Excellent awareness!"
              : pct >= 60
                ? "Good job — review and try again for level up."
                : "Review the discussion and try again."}
        </p>
        {perfect && (
          <div className="flex items-center justify-center gap-2 text-cyber-green text-sm mb-6 p-3 rounded-xl bg-cyber-green/10 border border-cyber-green/20">
            <TrendingUp className="h-4 w-4" />
            Full marks — level progression unlocked!
          </div>
        )}
        <Button
          variant="cyber"
          onClick={() => {
            setCurrentIndex(0);
            setSelectedIndex(null);
            setShowFeedback(false);
            setScore(0);
            setFinished(false);
            setCompletionHandled(false);
          }}
        >
          Retake Quiz
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <Badge variant="outline">
          Question {currentIndex + 1} of {questions.length}
          {level ? ` • Level ${level}` : ""}
        </Badge>
        <span className="text-sm text-muted-foreground">Score: {score}</span>
      </div>
      <Progress value={progress} className="mb-6 h-2" />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="glass-card"
        >
          <h3 className="text-lg font-semibold mb-6">{current.question}</h3>

          <div className="space-y-3">
            {current.options.map((option, index) => {
              const isSelected = selectedIndex === index;
              const isCorrect = index === current.correctIndex;
              let stateClass = "hover:border-brand-dark/50 hover:bg-muted/60 dark:hover:border-brand/50 dark:hover:bg-muted/40";

              if (showFeedback) {
                if (isCorrect)
                  stateClass = "border-cyber-green bg-cyber-green/10";
                else if (isSelected && !isCorrect)
                  stateClass = "border-cyber-red bg-cyber-red/10";
                else stateClass = "opacity-50";
              }                 else if (isSelected) {
                stateClass = "border-brand-dark bg-accent dark:border-brand dark:bg-brand/10";
              }

              return (
                <button
                  key={index}
                  type="button"
                  disabled={showFeedback}
                  onClick={() => handleSelect(index)}
                  className={cn(
                    "w-full text-left p-4 rounded-xl border border-border transition-all flex items-center justify-between gap-2",
                    stateClass
                  )}
                >
                  <span className="text-sm">{option}</span>
                  {showFeedback && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 text-cyber-green shrink-0" />
                  )}
                  {showFeedback && isSelected && !isCorrect && (
                    <XCircle className="h-5 w-5 text-cyber-red shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {showFeedback && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-6 p-4 rounded-xl bg-accent border border-border dark:bg-brand/10 dark:border-brand/20"
              >
                <p className="text-sm">{current.explanation}</p>
                <Button
                  variant="cyber"
                  className="mt-4 w-full"
                  onClick={handleNext}
                >
                  {currentIndex < questions.length - 1 ? (
                    <>
                      Next Question
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </>
                  ) : (
                    "See Results"
                  )}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
