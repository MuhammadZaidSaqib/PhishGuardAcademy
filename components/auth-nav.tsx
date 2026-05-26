"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AuthNavClerk } from "@/components/auth-nav-clerk";

const clerkEnabled =
  typeof process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY === "string" &&
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.startsWith("pk_") &&
  !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.includes(
    "your_publishable_key"
  ) &&
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.length > 20;

export function AuthNavButtons({ className = "" }: { className?: string }) {
  if (clerkEnabled) {
    return <AuthNavClerk className={className} />;
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Link href="/sign-in">
        <Button variant="ghost" size="sm">
          Sign In
        </Button>
      </Link>
      <Link href="/sign-up">
        <Button variant="cyber" size="sm">
          Get Started
        </Button>
      </Link>
    </div>
  );
}
