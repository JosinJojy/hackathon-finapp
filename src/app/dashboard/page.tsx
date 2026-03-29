import { PageWrapper } from "@/components/layout/page-wrapper";
import { mockUser, recentActivity } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight, Activity } from "lucide-react";
import NetWorthChart from "@/components/dashboard/net-worth-chart";

export default function Dashboard() {
  return (
    <PageWrapper>
      <div className="flex flex-col gap-8">
        {/* Hero Section */}
        <section className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
            Total Net Worth
          </p>
          <div className="flex items-baseline gap-4">
            <h1 className="hero-number">
              ${mockUser.netWorth.toLocaleString()}
            </h1>
            <span className="flex items-center text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">
              <ArrowUpRight className="h-4 w-4 mr-1" />
              +14.2% YTD
            </span>
          </div>
        </section>

        {/* Metric Cards */}
        <section className="grid gap-6 md:grid-cols-3">
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Monthly Income
              </CardTitle>
              <ArrowUpRight className="h-4 w-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${mockUser.monthlyIncome.toLocaleString()}
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Monthly Expenses
              </CardTitle>
              <ArrowDownRight className="h-4 w-4 text-rose-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${mockUser.monthlyExpenses.toLocaleString()}
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Aura Health Score
              </CardTitle>
              <Activity className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold flex items-center gap-2">
                {mockUser.healthScore}{" "}
                <span className="text-sm font-normal text-muted-foreground">
                  / 100
                </span>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Chart & Activity */}
        <div className="flex flex-col md:flex-row gap-6">
          <Card className="glass-card flex-1 min-h-[400px]">
            <CardHeader>
              <CardTitle className="font-medium text-lg">
                Wealth Trajectory
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <NetWorthChart />
            </CardContent>
          </Card>

          <Card className="glass-card w-full md:w-96 shrink-0">
            <CardHeader>
              <CardTitle className="font-medium text-lg">
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {recentActivity.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-center justify-between"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {activity.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {activity.date}
                      </p>
                    </div>
                    <div
                      className={`text-sm font-medium ${activity.amount > 0 ? "text-primary" : "text-foreground"}`}
                    >
                      {activity.amount > 0 ? "+" : ""}
                      {activity.amount.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageWrapper>
  );
}
