export const trainingModules = [
  { id: 1, name: "Email Phishing Basics", progress: 100, status: "completed" },
  { id: 2, name: "URL & Domain Analysis", progress: 75, status: "in-progress" },
  { id: 3, name: "Social Engineering", progress: 40, status: "in-progress" },
  { id: 4, name: "Mobile Smishing", progress: 0, status: "locked" },
  { id: 5, name: "Advanced Spear Phishing", progress: 0, status: "locked" },
];

export const threatAlerts = [
  {
    id: 1,
    severity: "high" as const,
    title: "New PayPal phishing wave detected",
    time: "2 hours ago",
  },
  {
    id: 2,
    severity: "medium" as const,
    title: "Fake Microsoft 365 login pages circulating",
    time: "1 day ago",
  },
  {
    id: 3,
    severity: "low" as const,
    title: "Holiday gift card scam trend rising",
    time: "3 days ago",
  },
];

export const recentActivity = [
  { id: 1, action: "Completed quiz: Email Phishing", score: "4/5", time: "Today" },
  { id: 2, action: "Finished module: Email Basics", score: "100%", time: "Yesterday" },
  { id: 3, action: "Spotted scam in demo challenge", score: "✓", time: "2 days ago" },
  { id: 4, action: "Earned badge: Link Detective", score: "🏆", time: "3 days ago" },
];

export const weeklyProgress = [
  { day: "Mon", score: 65 },
  { day: "Tue", score: 72 },
  { day: "Wed", score: 80 },
  { day: "Thu", score: 75 },
  { day: "Fri", score: 88 },
  { day: "Sat", score: 92 },
  { day: "Sun", score: 85 },
];

export const badges = [
  { id: 1, name: "First Steps", earned: true, icon: "🛡️" },
  { id: 2, name: "Link Detective", earned: true, icon: "🔗" },
  { id: 3, name: "Quiz Master", earned: false, icon: "🎯" },
  { id: 4, name: "Phish Hunter", earned: false, icon: "🎣" },
];
