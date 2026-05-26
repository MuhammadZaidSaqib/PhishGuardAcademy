import Link from "next/link";
import { Shield, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ClerkSetupNoticeProps {
  type?: "sign-in" | "sign-up";
}

export function ClerkSetupNotice({ type = "sign-in" }: ClerkSetupNoticeProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-cyber-gradient grid-bg">
      <Link href="/" className="flex items-center gap-2 mb-8">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-cyber-blue to-cyber-purple">
          <Shield className="h-6 w-6 text-cyber-navy" />
        </div>
        <span className="font-bold text-xl">
          Phish<span className="brand-highlight">Guard</span> Academy
        </span>
      </Link>

      <div className="glass-card max-w-md w-full p-8 text-center cyber-border-glow">
        <KeyRound className="h-12 w-12 brand-highlight mx-auto mb-4" />
        <h1 className="text-xl font-bold mb-2">Clerk Authentication Setup</h1>
        <p className="text-sm text-muted-foreground mb-6">
          Add your Clerk API keys to <code className="brand-highlight">.env.local</code> to
          enable {type === "sign-in" ? "sign in" : "sign up"}. The rest of the app runs in
          demo mode without keys.
        </p>
        <ol className="text-left text-sm text-muted-foreground space-y-2 mb-6">
          <li>1. Create a free app at clerk.com</li>
          <li>2. Copy publishable + secret keys</li>
          <li>3. Paste into .env.local and restart the dev server</li>
        </ol>
        <div className="flex flex-col gap-2">
          <Link href="/dashboard">
            <Button variant="cyber" className="w-full">
              Open Demo Dashboard
            </Button>
          </Link>
          <Link href="/">
            <Button variant="ghost" className="w-full">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
