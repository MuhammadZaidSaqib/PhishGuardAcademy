"use client";

import { AlertTriangle, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface AlertBannerProps {
  title: string;
  message: string;
  variant?: "warning" | "danger" | "info";
  dismissible?: boolean;
  className?: string;
}

export function AlertBanner({
  title,
  message,
  variant = "warning",
  dismissible = true,
  className,
}: AlertBannerProps) {
  const [visible, setVisible] = useState(true);

  const styles = {
    warning:
      "bg-amber-50 border-amber-300 text-amber-950 dark:bg-amber-500/10 dark:border-amber-500/30 dark:text-amber-100",
    danger:
      "bg-red-50 border-red-300 text-red-950 dark:bg-cyber-red/10 dark:border-cyber-red/30 dark:text-red-100",
    info: "bg-[#f5f2dc] border-brand-dark/50 text-[#4a4632] dark:bg-brand/10 dark:border-brand/30 dark:text-foreground",
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, height: 0 }}
          className={cn(
            "flex items-start gap-3 p-4 rounded-xl border",
            styles[variant],
            className
          )}
        >
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold text-sm">{title}</p>
            <p className="text-sm opacity-90 mt-1">{message}</p>
          </div>
          {dismissible && (
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="opacity-70 hover:opacity-100"
              aria-label="Dismiss"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
