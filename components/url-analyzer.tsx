"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Link2, ShieldAlert, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function UrlAnalyzer() {
  const [url, setUrl] = useState("");
  const [analysis, setAnalysis] = useState<{
    domain: string;
    legitimate: boolean;
    issues: string[];
  } | null>(null);

  const analyzeUrl = () => {
    try {
      const parsed = new URL(url.startsWith("http") ? url : `https://${url}`);
      const host = parsed.hostname;
      const issues: string[] = [];

      if (host.includes("-secure") || host.includes("login-")) {
        issues.push("Suspicious subdomain pattern");
      }
      if (!host.endsWith(".com") && !host.endsWith(".org") && !host.endsWith(".edu")) {
        issues.push(`Unusual TLD: ${host.split(".").pop()}`);
      }
      if (/\d/.test(host.replace(/\./g, ""))) {
        issues.push("Domain contains numbers (possible typosquat)");
      }
      if (host.split(".").length > 3) {
        issues.push("Excessive subdomains — possible redirect chain");
      }

      setAnalysis({
        domain: host,
        legitimate: issues.length === 0,
        issues,
      });
    } catch {
      setAnalysis({
        domain: "invalid",
        legitimate: false,
        issues: ["Malformed URL — do not click"],
      });
    }
  };

  return (
    <div className="glass-card">
      <h3 className="font-semibold mb-2 flex items-center gap-2">
        <Link2 className="h-5 w-5 brand-highlight" />
        Fake URL Analyzer
      </h3>
      <div className="flex gap-2 mb-4">
        <Input
          placeholder="https://www.example.com/path"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <Button variant="glass" onClick={analyzeUrl}>
          Analyze
        </Button>
      </div>

      {analysis && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 rounded-xl code-surface font-mono text-sm text-foreground"
        >
          <div className="flex items-center gap-2 mb-2">
            {analysis.legitimate ? (
              <ShieldCheck className="h-4 w-4 text-cyber-green" />
            ) : (
              <ShieldAlert className="h-4 w-4 text-cyber-red" />
            )}
            <span>{analysis.domain}</span>
          </div>
          {analysis.issues.length > 0 ? (
            <ul className="text-xs text-cyber-red space-y-1">
              {analysis.issues.map((i) => (
                <li key={i}>⚠ {i}</li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-cyber-green">No obvious URL red flags</p>
          )}
        </motion.div>
      )}
    </div>
  );
}
