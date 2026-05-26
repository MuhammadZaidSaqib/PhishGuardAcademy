"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield,
  Mail,
  AlertTriangle,
  Lock,
  Eye,
  ArrowRight,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTypingAnimation } from "@/hooks/use-typing-animation";

const floatingIcons = [
  { Icon: Shield, delay: 0, x: "10%", y: "20%" },
  { Icon: Lock, delay: 0.5, x: "85%", y: "15%" },
  { Icon: Eye, delay: 1, x: "75%", y: "70%" },
  { Icon: AlertTriangle, delay: 1.5, x: "15%", y: "75%" },
];

export function HeroSection() {
  const typedText = useTypingAnimation(
    ["Phishing Emails", "Fake Websites", "Social Engineering", "Smishing Attacks"],
    80,
    2000
  );

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-cyber-gradient grid-bg" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-dark/25 dark:bg-brand/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand/30 dark:bg-brand-dark/20 rounded-full blur-3xl" />

      {floatingIcons.map(({ Icon, delay, x, y }, i) => (
        <motion.div
          key={i}
          className="absolute hidden lg:block text-brand-dark/40 dark:text-brand/20"
          style={{ left: x, top: y }}
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, delay, repeat: Infinity }}
        >
          <Icon className="h-12 w-12" />
        </motion.div>
      ))}

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 text-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-green opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-green" />
              </span>
              Live threat intelligence enabled
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Protect Yourself From{" "}
              <span className="cyber-text-gradient">Phishing Attacks</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-4 max-w-xl">
              Learn how to identify{" "}
              <span className="brand-highlight font-mono font-medium">{typedText}</span>
              <span className="animate-pulse">|</span> through interactive training.
            </p>

            <p className="text-muted-foreground mb-8 max-w-xl">
              Master the skills to spot phishing emails, fake websites, and social
              engineering attacks before they compromise your security.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/sign-up">
                <Button variant="cyber" size="lg" className="group">
                  Start Training
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/demo">
                <Button variant="glass" size="lg">
                  <Play className="mr-2 h-4 w-4" />
                  Watch Demo
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <PhishingEmailMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PhishingEmailMockup() {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4, repeat: Infinity }}
      className="glass-card max-w-md mx-auto lg:ml-auto cyber-border-glow"
    >
      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-cyber-red" />
          <div className="w-3 h-3 rounded-full bg-amber-400" />
          <div className="w-3 h-3 rounded-full bg-cyber-green" />
        </div>
        <span className="text-xs text-muted-foreground ml-2">Inbox — Suspicious</span>
      </div>

      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-full bg-cyber-red/20 flex items-center justify-center">
            <Mail className="h-5 w-5 text-cyber-red" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start gap-2">
              <p className="font-semibold text-sm truncate">PayPal Security</p>
              <span className="text-xs text-cyber-red shrink-0">URGENT</span>
            </div>
            <p className="text-xs text-muted-foreground truncate">
              security@paypa1-support.com
            </p>
          </div>
        </div>

        <p className="font-medium text-sm">
          Your account will be suspended in 24 hours
        </p>
        <p className="text-sm text-muted-foreground">
          Click the link below to verify your identity immediately...
        </p>

        <motion.div
          animate={{ boxShadow: ["0 0 0px rgba(239,68,68,0)", "0 0 20px rgba(239,68,68,0.5)", "0 0 0px rgba(239,68,68,0)"] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="p-3 rounded-lg bg-cyber-red/10 border border-cyber-red/30"
        >
          <p className="text-xs text-cyber-red font-mono break-all">
            http://paypa1-secure.xyz/verify
          </p>
          <div className="flex items-center gap-1 mt-2 text-xs text-cyber-red">
            <AlertTriangle className="h-3 w-3" />
            Suspicious link detected
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
