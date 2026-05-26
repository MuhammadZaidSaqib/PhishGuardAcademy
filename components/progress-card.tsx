"use client";

import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ProgressCardProps {
  title: string;
  progress: number;
  status: "completed" | "in-progress" | "locked";
  index?: number;
}

export function ProgressCard({
  title,
  progress,
  status,
  index = 0,
}: ProgressCardProps) {
  const statusBadge = {
    completed: { label: "Completed", variant: "success" as const },
    "in-progress": { label: "In Progress", variant: "warning" as const },
    locked: { label: "Locked", variant: "secondary" as const },
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        "glass-card p-4",
        status === "locked" && "opacity-60"
      )}
    >
      <div className="flex justify-between items-start mb-3">
        <h4 className="font-medium text-sm">{title}</h4>
        <Badge variant={statusBadge[status].variant}>
          {statusBadge[status].label}
        </Badge>
      </div>
      <Progress value={progress} className="h-1.5" />
      <p className="text-xs text-muted-foreground mt-2">{progress}% complete</p>
    </motion.div>
  );
}
