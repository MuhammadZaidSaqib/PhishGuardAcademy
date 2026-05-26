export interface TrainingLevel {
  level: number;
  name: string;
  description: string;
  color: string;
}

export const TRAINING_LEVELS: TrainingLevel[] = [
  {
    level: 1,
    name: "Beginner",
    description: "Core phishing concepts and email red flags",
    color: "text-brand",
  },
  {
    level: 2,
    name: "Intermediate",
    description: "URL analysis, spoofing, and social engineering",
    color: "text-brand-light",
  },
  {
    level: 3,
    name: "Advanced",
    description: "Spear phishing, BEC, and multi-vector attacks",
    color: "text-brand-dark",
  },
  {
    level: 4,
    name: "Expert",
    description: "APT lures, zero-day scams, and executive threats",
    color: "text-brand-muted",
  },
];

export const MAX_LEVEL = TRAINING_LEVELS.length;

export function getLevelInfo(level: number): TrainingLevel {
  return TRAINING_LEVELS.find((l) => l.level === level) ?? TRAINING_LEVELS[0];
}

export const LEVEL_STORAGE_KEY = "phishguard-training-level";
