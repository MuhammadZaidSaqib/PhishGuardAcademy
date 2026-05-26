"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

/** Mock AI email analyzer — demonstrates UX for a real API integration */
export function PhishingDetector() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    risk: "high" | "low" | "medium";
    flags: string[];
  } | null>(null);

  const analyze = () => {
    if (!input.trim()) {
      toast.error("Enter an email address or URL to analyze");
      return;
    }

    setLoading(true);
    setResult(null);

    setTimeout(() => {
      const lower = input.toLowerCase();
      const flags: string[] = [];
      let risk: "high" | "medium" | "low" = "low";

      if (/paypa[1l]|amaz0n|micros0ft|secure-login|\.xyz|bit\.ly/i.test(lower)) {
        flags.push("Typosquatted or suspicious domain detected");
        risk = "high";
      }
      if (/urgent|suspend|verify now|click here|password/i.test(lower)) {
        flags.push("Urgency or credential-harvesting language");
        risk = risk === "high" ? "high" : "medium";
      }
      if (/http:\/\//.test(lower)) {
        flags.push("Insecure HTTP protocol");
        risk = "high";
      }
      if (flags.length === 0) {
        flags.push("No obvious phishing indicators in this sample");
      }

      setResult({ risk, flags });
      setLoading(false);
      toast.info("Analysis complete", {
        description: `Risk level: ${risk.toUpperCase()}`,
      });
    }, 1500);
  };

  return (
    <div className="glass-card">
      <h3 className="font-semibold mb-2 flex items-center gap-2">
        <Search className="h-5 w-5 brand-highlight" />
        Phishing Detector (Demo AI)
      </h3>
      <p className="text-xs text-muted-foreground mb-4">
        Paste a sender email or URL for a simulated threat analysis.
      </p>
      <div className="flex gap-2">
        <Input
          placeholder="e.g. security@paypa1.com or http://fake-bank.xyz"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && analyze()}
        />
        <Button variant="cyber" onClick={analyze} disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Scan"}
        </Button>
      </div>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-4 rounded-xl border border-border bg-muted/50 dark:bg-transparent"
        >
          <div className="flex items-center gap-2 mb-2">
            {result.risk === "high" ? (
              <AlertTriangle className="h-5 w-5 text-cyber-red" />
            ) : (
              <CheckCircle2 className="h-5 w-5 text-cyber-green" />
            )}
            <span className="font-semibold capitalize">
              Risk: {result.risk}
            </span>
          </div>
          <ul className="space-y-1">
            {result.flags.map((f) => (
              <li key={f} className="text-xs text-muted-foreground">
                • {f}
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  );
}
