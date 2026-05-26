"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AiTrainingFlow } from "@/components/ai-training-flow";
import { Badge } from "@/components/ui/badge";
import { Brain, Sparkles } from "lucide-react";

export default function QuizPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="pt-24 pb-16 container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Badge variant="outline" className="mb-4">
            <Brain className="h-3 w-3 mr-1 inline" />
            AI-Powered Training
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Adaptive <span className="cyber-text-gradient">Phishing Training</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto flex items-center justify-center gap-2 flex-wrap">
            <Sparkles className="h-4 w-4 brand-highlight shrink-0" />
            Prepare with AI → discuss with the coach → take a personalized quiz.
            Score 100% to level up.
          </p>
        </motion.div>

        <AiTrainingFlow />
      </div>

      <Footer />
    </main>
  );
}
