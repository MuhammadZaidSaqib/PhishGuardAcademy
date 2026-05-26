"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Clock,
  Target,
  Sparkles,
  Loader2,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PreparationContent } from "@/lib/preparation-fallback";
import { getLevelInfo } from "@/lib/training-levels";

interface PreparationCardProps {
  content: PreparationContent | null;
  level: number;
  loading?: boolean;
  onContinue: () => void;
}

export function PreparationCard({
  content,
  level,
  loading,
  onContinue,
}: PreparationCardProps) {
  const levelInfo = getLevelInfo(level);

  if (loading || !content) {
    return (
      <div className="glass-card max-w-3xl mx-auto p-12 text-center cyber-border-glow">
        <Loader2 className="h-10 w-10 animate-spin brand-highlight mx-auto mb-4" />
        <p className="text-muted-foreground">
          AI is preparing your Level {level} training module...
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card max-w-3xl mx-auto cyber-border-glow overflow-hidden"
    >
      <div className="p-6 md:p-8 border-b border-border bg-gradient-to-r from-accent to-muted dark:from-brand/10 dark:to-brand-dark/10">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <Badge variant="outline" className={levelInfo.color}>
            Level {level} — {levelInfo.name}
          </Badge>
          <Badge variant="secondary">
            <Clock className="h-3 w-3 mr-1" />
            ~{content.estimatedMinutes} min
          </Badge>
        </div>
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-xl bg-cyber-blue/20 flex items-center justify-center shrink-0">
            <BookOpen className="h-6 w-6 brand-highlight" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2">{content.title}</h2>
            <p className="text-muted-foreground">{content.summary}</p>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-8 space-y-6">
        <div>
          <h3 className="text-sm font-semibold flex items-center gap-2 mb-3">
            <Target className="h-4 w-4 brand-highlight" />
            Key Points
          </h3>
          <ul className="space-y-2">
            {content.keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyber-blue mt-2 shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold flex items-center gap-2 mb-3">
            <Sparkles className="h-4 w-4 brand-highlight" />
            Focus Topics
          </h3>
          <div className="flex flex-wrap gap-2">
            {content.focusTopics.map((topic) => (
              <Badge key={topic} variant="outline">
                {topic}
              </Badge>
            ))}
          </div>
        </div>

        {content.discussionPrompts.length > 0 && (
          <div className="p-4 rounded-xl bg-accent border border-border dark:bg-brand/5 dark:border-brand/20">
            <p className="text-xs text-muted-foreground mb-2">
              Next: discuss these with the AI coach
            </p>
            <ul className="text-sm space-y-1">
              {content.discussionPrompts.map((p) => (
                <li key={p}>• {p}</li>
              ))}
            </ul>
          </div>
        )}

        <Button variant="cyber" size="lg" className="w-full" onClick={onContinue}>
          Start Discussion with AI Coach
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
}
