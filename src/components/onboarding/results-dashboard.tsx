"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import type { FinancialData } from "./onboarding-flow";
import { useRouter } from "next/navigation";

export function ResultsDashboard({ data }: { data: FinancialData }) {
  const router = useRouter();

  const results = useMemo(() => {
    let score = 0;
    const categories = [];

    // 1. Emergency Fund (30 pts max)
    const targetFund = data.monthlyExpenses * 6 || 1;
    let emergencyPts = Math.min(30, (data.savings / targetFund) * 30);
    // Be generous if no expenses provided
    if (data.monthlyExpenses === 0 && data.savings > 0) emergencyPts = 30;
    score += emergencyPts;
    categories.push({
      name: "Emergency Liquidity",
      score: Math.round((emergencyPts / 30) * 100),
      label:
        emergencyPts >= 25
          ? "Excellent"
          : emergencyPts >= 15
            ? "Fair"
            : "Needs Focus",
    });

    // 2. Savings Rate (25 pts max)
    let ratePts = 0;
    if (data.monthlyIncome > 0) {
      const rate =
        (data.monthlyIncome - data.monthlyExpenses) / data.monthlyIncome;
      if (rate >= 0.2) ratePts = 25;
      else if (rate > 0) ratePts = (rate / 0.2) * 25;
    }
    score += ratePts;
    categories.push({
      name: "Cash Flow & Savings Rate",
      score: Math.round((ratePts / 25) * 100),
      label:
        ratePts >= 20 ? "Excellent" : ratePts >= 10 ? "Fair" : "Needs Focus",
    });

    // 3. Debt-to-Income (20 pts max)
    let debtPts = 20; // Default max if no debt
    if (data.monthlyIncome > 0 && data.debt > 0) {
      const annualIncome = data.monthlyIncome * 12;
      const dti = data.debt / annualIncome;

      if (dti <= 0.1) debtPts = 20;
      else if (dti >= 0.5) debtPts = 0;
      else {
        // Linear drop from 10% to 50% DTI
        const penalty = ((dti - 0.1) / 0.4) * 20;
        debtPts = Math.max(0, 20 - penalty);
      }
    }
    score += debtPts;
    categories.push({
      name: "Debt Management",
      score: Math.round((debtPts / 20) * 100),
      label:
        debtPts >= 15 ? "Excellent" : debtPts >= 8 ? "Fair" : "Needs Focus",
    });

    // 4. Investments (10 pts max)
    let invPts = 0;
    if (data.investments > 0) invPts = 5;
    if (data.monthlyIncome > 0 && data.investments > data.monthlyIncome * 6)
      invPts = 10;
    score += invPts;
    categories.push({
      name: "Wealth Building",
      score: Math.round((invPts / 10) * 100),
      label:
        invPts === 10 ? "Excellent" : invPts > 0 ? "Started" : "Needs Focus",
    });

    // 5. Protection (15 pts max)
    const insPts = data.hasInsurance ? 15 : 0;
    score += insPts;
    categories.push({
      name: "Downside Protection",
      score: Math.round((insPts / 15) * 100),
      label: insPts === 15 ? "Excellent" : "Needs Focus",
    });

    return {
      finalScore: Math.round(score),
      breakdown: categories,
    };
  }, [data]);

  const circleCircumference = 2 * Math.PI * 90; // r=90
  const strokeDashoffset =
    circleCircumference - (results.finalScore / 100) * circleCircumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-2xl mx-auto flex flex-col gap-10 py-8"
    >
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-heading text-primary">
          Analysis Complete
        </h1>
        <p className="text-muted-foreground w-3/4 mx-auto">
          Your financial diagnostics have been processed against our 5 actuarial
          dimensions.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-10 items-center justify-center">
        {/* Progress Ring */}
        <div className="relative w-64 h-64 flex items-center justify-center shrink-0">
          {/* Animated Background Glow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute inset-0 bg-primary/10 rounded-full blur-2xl animate-pulse"
          />

          <svg
            className="w-full h-full -rotate-90 relative z-10"
            viewBox="0 0 200 200"
          >
            {/* Background Track */}
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-muted/20"
            />
            {/* Progress Bar */}
            <motion.circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-primary drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]"
              strokeLinecap="round"
              strokeDasharray={circleCircumference}
              initial={{ strokeDashoffset: circleCircumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="text-6xl font-heading tracking-tighter"
            >
              {results.finalScore}
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="text-xs font-medium text-muted-foreground tracking-widest uppercase mt-1"
            >
              / 100 Score
            </motion.span>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="flex-1 w-full space-y-4">
          <h3 className="font-medium text-lg border-b pb-2 mb-4">
            Diagnostics Grid
          </h3>
          {results.breakdown.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 + idx * 0.1 }}
              className="space-y-1.5"
            >
              <div className="flex justify-between text-sm">
                <span className="font-medium text-foreground">{item.name}</span>
                <span
                  className={
                    item.label === "Excellent"
                      ? "text-primary"
                      : "text-muted-foreground"
                  }
                >
                  {item.label}
                </span>
              </div>
              <Progress value={item.score} className="h-1.5 bg-muted/50" />
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2 }}
        className="space-y-6 pt-6 border-t border-border"
      >
        <Card className="glass-card bg-primary/5 border-primary/20">
          <CardContent className="p-6 flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
            <div className="space-y-2">
              <h4 className="font-medium text-primary">Aura Insights</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {results.finalScore > 80
                  ? "Your foundational health is exceptional. Priority should shift toward optimizing exact asset allocation and tax-advantaged scaling."
                  : results.finalScore > 60
                    ? "You have a solid base, but there are structural leaks. Focusing on debt reduction and emergency liquidity scaling will dramatically improve your trajectory."
                    : "Your financial structure is currently fragile. The absolute priority must be securing 3 months of emergency liquidity before focusing on any aggressive debt paydown."}
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end mt-8">
          <Button
            onClick={() => router.push("/dashboard")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground group min-w-[180px]"
          >
            Enter Dashboard
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
