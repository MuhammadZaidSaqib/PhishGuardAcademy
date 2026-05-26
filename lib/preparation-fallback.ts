import { getLevelInfo } from "@/lib/training-levels";

export interface PreparationContent {
  title: string;
  summary: string;
  keyPoints: string[];
  focusTopics: string[];
  estimatedMinutes: number;
  discussionPrompts: string[];
}

export function getFallbackPreparation(level: number): PreparationContent {
  const info = getLevelInfo(level);

  const byLevel: Record<number, PreparationContent> = {
    1: {
      title: "Phishing Fundamentals",
      summary:
        "Learn to recognize urgency, suspicious senders, and dangerous links in everyday emails.",
      keyPoints: [
        "Never click links in unexpected urgent emails",
        "Verify sender addresses character-by-character",
        "Report suspicious messages to IT",
        "Use official apps/sites instead of email links",
      ],
      focusTopics: ["Email red flags", "Urgent language", "Link hovering"],
      estimatedMinutes: 5,
      discussionPrompts: [
        "What makes an email feel urgent?",
        "How do you verify a sender?",
      ],
    },
    2: {
      title: "URLs & Social Engineering",
      summary:
        "Analyze domains, HTTPS misconceptions, and manipulation tactics beyond email.",
      keyPoints: [
        "HTTPS does not prove a site is legitimate",
        "Watch for typosquatting and homoglyphs",
        "Be skeptical of unsolicited help desk calls",
        "Confirm requests via a second channel",
      ],
      focusTopics: ["Domain analysis", "Vishing", "Pretexting"],
      estimatedMinutes: 8,
      discussionPrompts: [
        "How would you spot paypa1.com vs paypal.com?",
        "When should you refuse an IT phone request?",
      ],
    },
    3: {
      title: "Targeted Attacks",
      summary:
        "Understand spear phishing, business email compromise, and hybrid campaigns.",
      keyPoints: [
        "Personalized lures reference real projects or colleagues",
        "BEC often involves payment or wire-transfer changes",
        "Check email headers and authentication results when possible",
        "Validate financial requests out-of-band",
      ],
      focusTopics: ["Spear phishing", "BEC", "Header analysis"],
      estimatedMinutes: 10,
      discussionPrompts: [
        "Why is spear phishing harder to detect?",
        "How do you validate a wire transfer change?",
      ],
    },
    4: {
      title: "Expert Threat Landscape",
      summary:
        "Tackle advanced lures, supply-chain themes, and executive impersonation.",
      keyPoints: [
        "APT-style lures mimic vendors and legal notices",
        "Deepfakes and AI-written scams are rising",
        "Zero-day themes exploit breaking news",
        "Executive impersonation uses tight deadlines",
      ],
      focusTopics: ["APT lures", "AI scams", "Executive threats"],
      estimatedMinutes: 12,
      discussionPrompts: [
        "How could AI make phishing more convincing?",
        "What policies protect executives?",
      ],
    },
  };

  const base = byLevel[level] ?? byLevel[1];
  return {
    ...base,
    title: `${info.name}: ${base.title}`,
  };
}
