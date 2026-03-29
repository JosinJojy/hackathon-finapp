import { PageWrapper } from "@/components/layout/page-wrapper";
import { mockUser, healthScoreBreakdown } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function HealthScore() {
  return (
    <PageWrapper>
      <div className="flex flex-col gap-8 max-w-4xl mx-auto">
        <section className="text-center space-y-4 py-8">
          <h1 className="text-3xl font-heading">Financial Health Overview</h1>
          <p className="text-muted-foreground w-3/4 mx-auto">
            Your overall Aura score is calculated based on emergency savings,
            debt management, investment diversification, and retirement
            trajectory.
          </p>
        </section>

        <section className="flex justify-center mb-8 relative">
          <div className="relative w-64 h-64 flex items-center justify-center rounded-full bg-card/30 border border-border shadow-2xl overflow-hidden glass-card">
            {/* The structural pulse background */}
            <div className="absolute inset-0 bg-primary/5 rounded-full animate-pulse blur-xl"></div>
            <div className="relative z-10 flex flex-col items-center justify-center">
              <span className="hero-number text-primary">
                {mockUser.healthScore}
              </span>
              <span className="text-sm font-medium text-muted-foreground tracking-widest uppercase mt-1">
                Excellent
              </span>
            </div>
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="text-xl font-medium mb-2">Category Breakdown</h2>
          {healthScoreBreakdown.map((item, i) => (
            <Card
              key={i}
              className="glass-card hover:bg-muted/10 transition-colors"
            >
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="w-full md:w-1/3 space-y-1">
                    <h3 className="font-medium">{item.category}</h3>
                    <p className="text-xs text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <div className="w-full md:w-1/2 flex items-center gap-4">
                    <Progress value={item.score} className="h-2 flex-1" />
                    <span className="text-sm font-medium w-8 text-right">
                      {item.score}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>
      </div>
    </PageWrapper>
  );
}
