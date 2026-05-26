"use client";

import { motion } from "framer-motion";
import { BookOpen, Target, Shield } from "lucide-react";

const steps = [
  {
    step: 1,
    icon: BookOpen,
    title: "Learn",
    description:
      "Study interactive modules covering email phishing, fake sites, and social engineering tactics.",
  },
  {
    step: 2,
    icon: Target,
    title: "Practice",
    description:
      "Apply skills in simulations and quizzes with realistic attack scenarios and instant feedback.",
  },
  {
    step: 3,
    icon: Shield,
    title: "Stay Safe",
    description:
      "Track progress, earn badges, and stay updated on emerging threats through your dashboard.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/80 to-transparent dark:via-brand/5" />
      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground">Three steps to phishing mastery</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-24 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-brand-dark/50 to-transparent dark:via-brand/50" />

          {steps.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="text-center relative"
            >
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5c5740] to-[#7a6f4a] text-white dark:from-brand dark:to-brand-light dark:text-cyber-navy font-bold text-xl mb-6 shadow-md dark:shadow-glow relative z-10">
                {item.step}
              </div>
              <div className="glass-card">
                <item.icon className="h-8 w-8 brand-highlight mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
