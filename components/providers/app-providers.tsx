"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "sonner";

const clerkPublishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
const clerkEnabled =
  clerkPublishableKey?.startsWith("pk_") &&
  !clerkPublishableKey.includes("your_publishable_key") &&
  clerkPublishableKey.length > 20;

export function AppProviders({ children }: { children: React.ReactNode }) {
  const inner = (
    <ThemeProvider>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          classNames: {
              toast: "glass border-brand/25",
          },
        }}
      />
    </ThemeProvider>
  );

  if (!clerkEnabled) {
    return inner;
  }

  return <ClerkProvider>{inner}</ClerkProvider>;
}
