"use client";

import { useCallback, useEffect, useState } from "react";
import { LEVEL_STORAGE_KEY, MAX_LEVEL } from "@/lib/training-levels";

export function useTrainingLevel() {
  const [level, setLevel] = useState(1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(LEVEL_STORAGE_KEY);
    if (stored) {
      const parsed = parseInt(stored, 10);
      if (parsed >= 1 && parsed <= MAX_LEVEL) setLevel(parsed);
    }
    setMounted(true);
  }, []);

  const saveLevel = useCallback((newLevel: number) => {
    const clamped = Math.min(Math.max(1, newLevel), MAX_LEVEL);
    setLevel(clamped);
    localStorage.setItem(LEVEL_STORAGE_KEY, String(clamped));
  }, []);

  const levelUp = useCallback(() => {
    setLevel((current) => {
      const next = Math.min(current + 1, MAX_LEVEL);
      localStorage.setItem(LEVEL_STORAGE_KEY, String(next));
      return next;
    });
  }, []);

  return { level, setLevel: saveLevel, levelUp, mounted, maxLevel: MAX_LEVEL };
}
