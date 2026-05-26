import { auth, currentUser } from "@clerk/nextjs/server";
import { isClerkConfigured } from "@/lib/clerk-config";
import { Navbar } from "@/components/navbar";
import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { ProgressCard } from "@/components/progress-card";
import { AlertBanner } from "@/components/alert-banner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  trainingModules,
  threatAlerts,
  recentActivity,
  weeklyProgress,
  badges,
} from "@/lib/dashboard-data";
import { DashboardChart } from "@/components/dashboard-chart";
import { Activity, Bell, Trophy, TrendingUp } from "lucide-react";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const clerkEnabled = isClerkConfigured();
  let firstName = "Trainee";

  if (clerkEnabled) {
    const { userId } = await auth();
    if (!userId) redirect("/sign-in");
    const user = await currentUser();
    firstName = user?.firstName ?? "Security";
  }
  const completedModules = trainingModules.filter(
    (m) => m.status === "completed"
  ).length;
  const avgProgress = Math.round(
    trainingModules.reduce((a, m) => a + m.progress, 0) / trainingModules.length
  );

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="flex pt-16">
        <DashboardSidebar />
        <main className="flex-1 p-4 lg:p-8">
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold mb-1">
              Welcome back, {firstName} 👋
            </h1>
            <p className="text-muted-foreground">
              Your security training command center
            </p>
          </div>

          {!clerkEnabled && (
            <AlertBanner
              title="Demo Mode"
              message="Clerk is not configured. Add API keys to .env.local for real authentication."
              variant="info"
              dismissible={false}
              className="mb-6"
            />
          )}

          <AlertBanner
            title="Active Threat Alert"
            message="New PayPal phishing campaign detected in the wild. Complete the URL Analysis module."
            variant="warning"
            className="mb-6"
          />

          {/* Stats row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Training Progress", value: `${avgProgress}%`, icon: TrendingUp },
              { label: "Quiz Score", value: "4/5", icon: Trophy },
              { label: "Modules Done", value: `${completedModules}/5`, icon: Activity },
              { label: "Threat Alerts", value: "3", icon: Bell },
            ].map((stat) => (
              <Card key={stat.label} className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <stat.icon className="h-8 w-8 text-brand-dark/60 dark:text-brand/50" />
                </div>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Training modules */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-lg font-semibold">Training Modules</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {trainingModules.map((mod, i) => (
                  <ProgressCard
                    key={mod.id}
                    title={mod.name}
                    progress={mod.progress}
                    status={mod.status as "completed" | "in-progress" | "locked"}
                    index={i}
                  />
                ))}
              </div>

              {/* Progress chart */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="text-base">Weekly Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <DashboardChart data={weeklyProgress} />
                </CardContent>
              </Card>
            </div>

            {/* Sidebar panels */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Bell className="h-4 w-4 brand-highlight" />
                    Threat Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {threatAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="p-3 rounded-lg bg-muted border border-border"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Badge
                          variant={
                            alert.severity === "high"
                              ? "danger"
                              : alert.severity === "medium"
                                ? "warning"
                                : "secondary"
                          }
                        >
                          {alert.severity}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {alert.time}
                        </span>
                      </div>
                      <p className="text-sm">{alert.title}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {recentActivity.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between items-start text-sm border-b border-border pb-2 last:border-0"
                    >
                      <div>
                        <p>{item.action}</p>
                        <p className="text-xs text-muted-foreground">{item.time}</p>
                      </div>
                      <span className="brand-highlight font-mono font-medium">{item.score}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-amber-400" />
                    Badges & Certificates
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {badges.map((b) => (
                      <div
                        key={b.id}
                        className={`p-3 rounded-xl text-center border ${
                          b.earned
                            ? "border-brand-dark/40 bg-accent dark:border-brand/30 dark:bg-brand/10"
                            : "border-border opacity-40"
                        }`}
                      >
                        <span className="text-2xl">{b.icon}</span>
                        <p className="text-xs mt-1 font-medium">{b.name}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
