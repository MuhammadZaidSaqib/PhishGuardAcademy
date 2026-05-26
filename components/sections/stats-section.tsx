"use client";

import { motion } from "framer-motion";
import { useAnimatedCounter } from "@/hooks/use-animated-counter";

const stats = [
  { label: "Phishing attacks daily", value: 3200000, suffix: "+" },
  { label: "Average cost per breach", value: 4800000, prefix: "$", format: true },
  { label: "Training completion rate", value: 94, suffix: "%" },
  { label: "Threat simulations", value: 150, suffix: "+" },
];

function StatItem({
  label,
  value,
  prefix = "",
  suffix = "",
  format = false,
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  format?: boolean;
}) {
  const count = useAnimatedCounter(value, 2500);

  const display = format
    ? `${(count / 1000000).toFixed(1)}M`
    : count.toLocaleString();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="text-center glass-card p-6"
    >
      <p className="text-3xl md:text-4xl font-bold cyber-text-gradient">
        {prefix}
        {display}
        {suffix}
      </p>
      <p className="text-sm text-muted-foreground mt-2">{label}</p>
    </motion.div>
  );
}

export function StatsSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
