# PhishGuard Academy

A modern, production-ready **phishing awareness training** web application built with Next.js 15, TypeScript, Tailwind CSS, Clerk authentication, and Framer Motion.

![PhishGuard Academy](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)

## Features

- **Landing page** — Animated hero, features, how-it-works, stats, quiz preview
- **Clerk authentication** — Sign in/up, protected dashboard, user profile
- **Dashboard** — Progress, modules, threat alerts, Recharts, badges
- **Demo simulation** — Fake emails, URL comparison, Spot the Scam challenge
- **AI adaptive training** — Preparation card → AI coach chat → personalized quiz (OpenAI)
- **Level progression** — 4 levels (Beginner → Expert); 100% quiz score unlocks next level
- **Dark/light theme** — next-themes with animated toggle
- **Bonus tools** — Mock phishing detector AI, URL analyzer, typing animation

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 15 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| shadcn/ui patterns | UI components |
| Framer Motion | Animations |
| Clerk | Authentication |
| next-themes | Theme switching |
| Recharts | Dashboard charts |
| Sonner | Toast notifications |
| Lucide React | Icons |

## Quick Start

### 1. Install dependencies

```bash
cd "c:\New folder"
npm install
```

### 2. Set up Clerk

1. Create a free account at [https://clerk.com](https://clerk.com)
2. Create a new application
3. Copy your API keys from **API Keys** in the dashboard

### 3. Set up OpenAI (AI training on `/quiz`)

1. Get an API key at [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Add to `.env.local`:

```env
OPENAI_API_KEY=sk-xxxxxxxx
OPENAI_MODEL=gpt-4o-mini
```

Without this key, the app uses built-in fallback content and practice quizzes.

### 4. Environment variables

Copy the example file and add your Clerk keys:

```bash
copy .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxx
CLERK_SECRET_KEY=sk_test_xxxxxxxx

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

### 5. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout + providers
│   ├── page.tsx            # Landing page
│   ├── globals.css         # Theme variables + utilities
│   ├── dashboard/          # Protected dashboard
│   ├── demo/               # Phishing simulation
│   ├── quiz/               # Interactive quiz
│   ├── about/              # About page
│   ├── sign-in/            # Clerk sign in
│   └── sign-up/            # Clerk sign up
├── components/
│   ├── ui/                 # shadcn-style primitives
│   ├── sections/           # Landing page sections
│   ├── providers/          # Clerk + theme providers
│   └── ...                 # Feature components
├── lib/                    # Data + utilities
├── hooks/                  # Custom React hooks
├── middleware.ts           # Clerk route protection
└── public/
```

## Pages

| Route | Description | Auth |
|-------|-------------|------|
| `/` | Landing page | Public |
| `/sign-in` | Clerk sign in | Public |
| `/sign-up` | Clerk sign up | Public |
| `/dashboard` | User dashboard | Protected |
| `/demo` | Phishing simulation | Public |
| `/quiz` | AI preparation → discussion → adaptive quiz | Public |
| `/about` | About page | Public |

## Deploy to Vercel

1. Push your code to GitHub
2. Import the repo at [https://vercel.com/new](https://vercel.com/new)
3. Add environment variables in Vercel project settings:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
   - Clerk redirect URLs (same as `.env.local`)
4. In Clerk dashboard, add your Vercel domain under **Allowed redirect URLs**
5. Deploy

```bash
npm run build
```

## Clerk Middleware

Protected routes are defined in `middleware.ts`:

```typescript
const isProtectedRoute = createRouteMatcher(["/dashboard(.*)"]);
```

Unauthenticated users visiting `/dashboard` are redirected to sign-in.

## AI Training Flow

1. **Preparation** — AI generates a level-appropriate study card (`/api/ai/preparation`)
2. **Discussion** — Chat with PhishGuard AI Coach (`/api/ai/chat`)
3. **Quiz** — AI builds 5 questions from your discussion (`/api/ai/quiz`)
4. **Level up** — Score 100% to advance (stored in `localStorage`)

Levels: Beginner → Intermediate → Advanced → Expert

## Customization

- **Quiz questions (fallback)**: Edit `lib/quiz-data.ts`
- **AI prompts**: Edit `app/api/ai/*/route.ts`
- **Demo emails**: Edit `lib/demo-data.ts`
- **Dashboard data**: Edit `lib/dashboard-data.ts`
- **Theme colors**: Edit `tailwind.config.ts` and `app/globals.css`

## License

MIT — Built for educational phishing awareness training.
