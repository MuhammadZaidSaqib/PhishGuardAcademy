import Link from "next/link";
import { Shield, Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-card/80 dark:bg-card/30">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#5c5740] to-[#7a6f4a] dark:from-brand dark:to-brand-light">
                <Shield className="h-5 w-5 text-white dark:text-cyber-navy" />
              </div>
              <span className="font-bold text-lg">
                Phish<span className="brand-highlight">Guard</span> Academy
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-md">
              Interactive phishing awareness training for teams and individuals.
              Learn to spot scams before they compromise your data.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/demo" className="link-brand">
                  Demo Simulation
                </Link>
              </li>
              <li>
                <Link href="/quiz" className="link-brand">
                  Interactive Quiz
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="link-brand">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="link-brand">
                  About Us
                </Link>
              </li>
              <li>
                <a href="mailto:security@phishguard.academy" className="link-brand">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} PhishGuard Academy. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="link-brand" aria-label="GitHub">
              <Github className="h-5 w-5" />
            </a>
            <a href="#" className="link-brand" aria-label="Twitter">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className="link-brand" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
