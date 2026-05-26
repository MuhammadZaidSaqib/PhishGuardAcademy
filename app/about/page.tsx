"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Shield, Users, BookOpen, ArrowRight } from "lucide-react";

const topics = [
  "What is phishing and why it works",
  "Email header and sender analysis",
  "URL and domain verification techniques",
  "Social engineering and pretexting",
  "Reporting procedures for your organization",
  "Building a security-first culture",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="pt-24 pb-16 container mx-auto px-4 lg:px-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-cyber-blue to-cyber-purple flex items-center justify-center">
              <Shield className="h-6 w-6 text-cyber-navy" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">
              About <span className="cyber-text-gradient">PhishGuard Academy</span>
            </h1>
          </div>

          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            PhishGuard Academy is an interactive phishing awareness training platform
            built for individuals and security teams. We combine realistic simulations,
            expert-curated content, and measurable progress tracking to reduce human
            risk — the #1 attack vector in modern breaches.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: Users,
                title: "For Everyone",
                text: "From executives to interns — no technical background required.",
              },
              {
                icon: BookOpen,
                title: "Evidence-Based",
                text: "Content aligned with NIST, CISA, and industry threat intelligence.",
              },
              {
                icon: Shield,
                title: "Hands-On",
                text: "Learn by doing with simulations, not passive slide decks.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card text-center p-6"
              >
                <item.icon className="h-8 w-8 brand-highlight mx-auto mb-3" />
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.text}</p>
              </motion.div>
            ))}
          </div>

          <div className="glass-card p-8 mb-8">
            <h2 className="text-xl font-semibold mb-4">What You&apos;ll Learn</h2>
            <ul className="space-y-3">
              {topics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-center gap-3 text-muted-foreground"
                >
                  <span className="h-2 w-2 rounded-full bg-cyber-blue" />
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/sign-up">
              <Button variant="cyber" size="lg">
                Start Free Training
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button variant="glass" size="lg">
                Try the Demo
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
