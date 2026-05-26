import Link from "next/link";
import { Shield } from "lucide-react";
import { isClerkConfigured } from "@/lib/clerk-config";
import { ClerkSetupNotice } from "@/components/clerk-setup-notice";
import { ClerkSignUpForm } from "@/components/clerk-sign-up-form";

export default function SignUpPage() {
  if (!isClerkConfigured()) {
    return <ClerkSetupNotice type="sign-up" />;
  }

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
      <ClerkSignUpForm />
    </div>
  );
}
