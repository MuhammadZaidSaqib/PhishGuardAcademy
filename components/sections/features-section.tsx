"use client";

import {
  Mail,
  Globe,
  Users,
  HelpCircle,
  Target,
  ShieldCheck,
} from "lucide-react";
import { FeatureCard } from "@/components/feature-card";

const features = [
  {
    icon: Mail,
    title: "Phishing Email Detection",
    description:
      "Learn to analyze headers, sender addresses, and suspicious content in real phishing templates.",
  },
  {
    icon: Globe,
    title: "Fake Website Identification",
    description:
      "Spot typosquatted domains, certificate issues, and cloned login pages before you enter credentials.",
  },
  {
    icon: Users,
    title: "Social Engineering Awareness",
    description:
      "Recognize manipulation tactics used in phone, chat, and in-person pretexting attacks.",
  },
  {
    icon: HelpCircle,
    title: "Interactive Quizzes",
    description:
      "Test your knowledge with scenario-based questions and instant expert feedback.",
  },
  {
    icon: Target,
    title: "Real-World Attack Examples",
    description:
      "Study deconstructed campaigns from recent breaches and industry threat reports.",
  },
  {
    icon: ShieldCheck,
    title: "Security Best Practices",
    description:
      "Build habits around MFA, reporting workflows, and safe link verification.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need to{" "}
            <span className="cyber-text-gradient">Stay Protected</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive training modules designed by security professionals
            to build real-world phishing detection skills.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
