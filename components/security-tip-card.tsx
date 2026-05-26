"use client";

import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";

interface SecurityTipCardProps {
  title: string;
  description: string;
  index?: number;
}

export function SecurityTipCard({
  title,
  description,
  index = 0,
}: SecurityTipCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-card p-4"
    >
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-lg bg-cyber-blue/20 flex items-center justify-center shrink-0">
          <Lightbulb className="h-4 w-4 brand-highlight" />
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-1">{title}</h4>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}
