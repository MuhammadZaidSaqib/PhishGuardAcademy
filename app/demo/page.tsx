"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FakeEmailCard } from "@/components/fake-email-card";
import { SecurityTipCard } from "@/components/security-tip-card";
import { AlertBanner } from "@/components/alert-banner";
import { UrlAnalyzer } from "@/components/url-analyzer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  fakeEmails,
  websiteComparisons,
  securityTips,
} from "@/lib/demo-data";
import { Globe, Target, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";

export default function DemoPage() {
  const [selectedEmailId, setSelectedEmailId] = useState<string | null>("1");
  const [challengeAnswer, setChallengeAnswer] = useState<"phishing" | "legit" | null>(
    null
  );
  const [challengeRevealed, setChallengeRevealed] = useState(false);

  const selectedEmail = fakeEmails.find((e) => e.id === selectedEmailId);

  const handleChallenge = (answer: "phishing" | "legit") => {
    setChallengeAnswer(answer);
    setChallengeRevealed(true);
    const correct = answer === "phishing";
    if (correct) {
      toast.success("Correct! You spotted the scam.");
    } else {
      toast.error("Incorrect — review the red flags below.");
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="pt-24 pb-16 container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Badge variant="outline" className="mb-4">
            Interactive Simulation
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Phishing <span className="cyber-text-gradient">Simulation Demo</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Analyze fake emails, compare legitimate vs phishing websites, and
            complete the Spot the Scam challenge.
          </p>
        </motion.div>

        <AlertBanner
          title="Training Environment"
          message="This is a safe sandbox. No real credentials or links will be transmitted."
          variant="info"
          dismissible={false}
          className="mb-8 max-w-4xl mx-auto"
        />

        {/* Email examples */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Target className="h-5 w-5 brand-highlight" />
            Fake Email Examples
          </h2>
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              {fakeEmails.map((email) => (
                <FakeEmailCard
                  key={email.id}
                  email={email}
                  selected={selectedEmailId === email.id}
                  onClick={() => setSelectedEmailId(email.id)}
                />
              ))}
            </div>
            {selectedEmail && (
              <FakeEmailCard email={selectedEmail} showDetails />
            )}
          </div>
        </section>

        {/* Website comparison */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Globe className="h-5 w-5 brand-highlight" />
            Real vs Fake Website Comparison
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {websiteComparisons.map((site) => (
              <motion.div
                key={site.id}
                whileHover={{ scale: 1.01 }}
                className={`glass-card ${
                  !site.isLegitimate ? "border-cyber-red/30" : "border-cyber-green/30"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">{site.label}</h3>
                  <Badge variant={site.isLegitimate ? "success" : "danger"}>
                    {site.isLegitimate ? "Legitimate" : "Phishing"}
                  </Badge>
                </div>
                <p className="font-mono text-sm text-foreground break-all mb-4 p-3 rounded-lg code-surface">
                  {site.url}
                </p>
                <ul className="space-y-2">
                  {site.indicators.map((ind) => (
                    <li
                      key={ind}
                      className="text-xs text-muted-foreground flex items-center gap-2"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          site.isLegitimate ? "bg-cyber-green" : "bg-cyber-red"
                        }`}
                      />
                      {ind}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <div className="mt-6 max-w-xl">
            <UrlAnalyzer />
          </div>
        </section>

        {/* Spot the Scam */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold mb-6">Spot the Scam Challenge</h2>
          <div className="glass-card max-w-2xl mx-auto cyber-border-glow p-6">
            <p className="text-sm mb-4">
              <strong>Scenario:</strong> You receive this message: &quot;URGENT: Your
              Microsoft 365 password expires today. Verify at
              http://microsoft-secure-login.xyz/verify&quot;
            </p>
            <p className="text-muted-foreground text-sm mb-6">
              Is this phishing or legitimate?
            </p>
            <div className="flex gap-4">
              <Button
                variant="outline"
                className="flex-1 border-cyber-red/50 hover:bg-cyber-red/10"
                onClick={() => handleChallenge("phishing")}
                disabled={challengeRevealed}
              >
                <XCircle className="mr-2 h-4 w-4 text-cyber-red" />
                Phishing
              </Button>
              <Button
                variant="outline"
                className="flex-1 border-cyber-green/50 hover:bg-cyber-green/10"
                onClick={() => handleChallenge("legit")}
                disabled={challengeRevealed}
              >
                <CheckCircle2 className="mr-2 h-4 w-4 text-cyber-green" />
                Legitimate
              </Button>
            </div>
            {challengeRevealed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 p-4 rounded-xl bg-accent border border-border text-sm dark:bg-brand/10 dark:border-brand/20"
              >
                {challengeAnswer === "phishing" ? (
                  <p className="text-cyber-green">
                    ✓ Correct! Red flags: urgency, .xyz domain, HTTP, generic
                    Microsoft impersonation.
                  </p>
                ) : (
                  <p className="text-cyber-red">
                    ✗ This is phishing. Never use links from urgent security emails.
                  </p>
                )}
              </motion.div>
            )}
          </div>
        </section>

        {/* Security tips */}
        <section>
          <h2 className="text-xl font-semibold mb-6">Security Tips</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {securityTips.map((tip, i) => (
              <SecurityTipCard key={tip.title} {...tip} index={i} />
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
