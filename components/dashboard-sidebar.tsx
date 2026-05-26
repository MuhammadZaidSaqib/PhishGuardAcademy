"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Play,
  HelpCircle,
  Shield,
  BookOpen,
  Award,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { User } from "lucide-react";
import { DashboardUserButton } from "@/components/dashboard-user-button";

const clerkEnabled =
  typeof process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY === "string" &&
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.startsWith("pk_") &&
  !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.includes(
    "your_publishable_key"
  ) &&
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.length > 20;

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/demo", label: "Simulation", icon: Play },
  { href: "/quiz", label: "Quiz", icon: HelpCircle },
  { href: "/about", label: "Resources", icon: BookOpen },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-64 glass border-r border-border min-h-[calc(100vh-4rem)] p-4">
      <div className="flex items-center gap-2 mb-8 px-2">
        <Shield className="h-6 w-6 brand-highlight" />
        <span className="font-bold">
          Phish<span className="brand-highlight">Guard</span>
        </span>
      </div>

      <nav className="flex-1 space-y-1">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all",
                active
                  ? "bg-accent text-[#5c5740] border border-brand-dark/40 dark:bg-brand/20 dark:text-brand dark:border-brand/30"
                  : "text-muted-foreground surface-hover hover:text-foreground"
              )}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-border">
        <Link
          href="/quiz"
          className="flex items-center gap-2 px-3 py-2 text-sm link-brand mb-4"
        >
          <Award className="h-4 w-4" />
          Earn badges
        </Link>
        <div className="flex items-center gap-3 px-2">
          {clerkEnabled ? (
            <DashboardUserButton />
          ) : (
            <div className="h-8 w-8 rounded-full bg-cyber-blue/20 flex items-center justify-center">
              <User className="h-4 w-4 brand-highlight" />
            </div>
          )}
          <span className="text-xs text-muted-foreground">Account</span>
        </div>
      </div>
    </aside>
  );
}
