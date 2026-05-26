import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        brand: {
          DEFAULT: "#EAE6BC",
          light: "#F5F2DC",
          dark: "#C9C4A0",
          muted: "#D8D4B0",
        },
        cyber: {
          navy: "#0a0f1e",
          dark: "#0d1424",
          blue: "#EAE6BC",
          cyan: "#F5F2DC",
          purple: "#C9C4A0",
          green: "#10b981",
          red: "#ef4444",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      animation: {
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "cyber-gradient":
          "radial-gradient(ellipse at top, rgba(234, 230, 188, 0.18) 0%, transparent 50%), radial-gradient(ellipse at bottom right, rgba(201, 196, 160, 0.12) 0%, transparent 50%)",
        "glass-gradient":
          "linear-gradient(135deg, rgba(234, 230, 188, 0.12) 0%, rgba(234, 230, 188, 0.04) 100%)",
      },
      boxShadow: {
        glow: "0 0 20px rgba(234, 230, 188, 0.35)",
        "glow-lg": "0 0 40px rgba(234, 230, 188, 0.45)",
        glass: "0 8px 32px rgba(0, 0, 0, 0.3)",
        card: "0 1px 3px rgba(74, 70, 50, 0.12), 0 4px 12px rgba(74, 70, 50, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
