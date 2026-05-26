"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function QuizPreviewSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="glass-card max-w-4xl mx-auto text-center p-8 md:p-12 cyber-border-glow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">
              Test Your <span className="cyber-text-gradient">Phishing IQ</span>
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              AI preparation → coach discussion → personalized quiz. Score 100% to
              advance through 4 difficulty levels.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8 text-sm text-muted-foreground">
              <span>✓ Multiple choice</span>
              <span>✓ Instant feedback</span>
              <span>✓ Score tracker</span>
              <span>✓ Progress bar</span>
            </div>
            <Link href="/quiz">
              <Button variant="cyber" size="lg">
                Start Quiz
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
