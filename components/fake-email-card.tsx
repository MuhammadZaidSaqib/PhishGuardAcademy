"use client";

import { motion } from "framer-motion";
import { Mail, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FakeEmail } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

interface FakeEmailCardProps {
  email: FakeEmail;
  selected?: boolean;
  onClick?: () => void;
  showDetails?: boolean;
}

export function FakeEmailCard({
  email,
  selected,
  onClick,
  showDetails = false,
}: FakeEmailCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      onClick={onClick}
      className={cn(
        "glass-card cursor-pointer transition-all",
        selected && "cyber-border-glow",
        onClick && "hover:border-cyber-blue/30"
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "h-10 w-10 rounded-full flex items-center justify-center",
            email.isPhishing ? "bg-cyber-red/20" : "bg-cyber-green/20"
          )}
        >
          <Mail
            className={cn(
              "h-5 w-5",
              email.isPhishing ? "text-cyber-red" : "text-cyber-green"
            )}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <p className="font-semibold text-sm truncate">{email.subject}</p>
            <Badge variant={email.isPhishing ? "danger" : "success"}>
              {email.isPhishing ? "Phishing" : "Legitimate"}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground font-mono truncate">
            {email.from}
          </p>
          <p className="text-sm text-muted-foreground mt-2">{email.preview}</p>
        </div>
      </div>

      {showDetails && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-4 pt-4 border-t border-border"
        >
          <pre className="text-xs whitespace-pre-wrap font-mono text-foreground code-surface p-4">
            {email.body}
          </pre>
          {email.redFlags.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-semibold text-cyber-red flex items-center gap-1 mb-2">
                <AlertTriangle className="h-3 w-3" />
                Red Flags
              </p>
              <ul className="space-y-1">
                {email.redFlags.map((flag) => (
                  <li
                    key={flag}
                    className="text-xs text-cyber-red/90 flex items-center gap-2"
                  >
                    <span className="h-1 w-1 rounded-full bg-cyber-red" />
                    {flag}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {!email.isPhishing && (
            <p className="text-xs text-cyber-green flex items-center gap-1 mt-4">
              <CheckCircle2 className="h-3 w-3" />
              This appears to be a legitimate notification pattern.
            </p>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
