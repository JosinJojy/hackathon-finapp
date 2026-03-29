"use client"

import { useState, useMemo } from "react"
import { PageWrapper } from "@/components/layout/page-wrapper"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import ProjectionChart, { ProjectionDataPoint } from "@/components/fire-planner/projection-chart"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { mockUser } from "@/lib/mock-data"

export default function FirePlanner() {
  // Input State
  const [age, setAge] = useState<number>(mockUser.currentAge);
  const [targetAge, setTargetAge] = useState<number>(mockUser.targetRetirementAge);
  const [monthlyIncome, setMonthlyIncome] = useState<number>(mockUser.monthlyIncome);
  const [monthlyExpenses, setMonthlyExpenses] = useState<number>(mockUser.monthlyExpenses);
  const [savings, setSavings] = useState<number>(250000); // base savings
  const [rate, setRate] = useState<number>(10); // 10% expected return rate

  // Logic Calculations
  const calculated = useMemo(() => {
    // 1. Target Corpus (25x yearly expenses)
    const annualExpenses = monthlyExpenses * 12;
    const corpus = annualExpenses * 25;

    // 2. Years left
    const yearsLeft = targetAge - age;

    // 3. Mathematical check
    if (yearsLeft <= 0) {
      return {
        corpus,
        yearsLeft,
        requiredSIP: 0,
        data: [{ age: age, projected: savings }, { age: age + 1, projected: savings }],
        reachedAgeLimit: true
      };
    }

    // Solve for PMT
    // FV of current savings
    const r = rate / 100;
    const n = yearsLeft;
    const fvSavings = savings * Math.pow(1 + r, n);
    
    // Shortfall
    const shortfall = corpus - fvSavings;

    let annualRequired = 0;
    if (shortfall > 0) {
      if (r === 0) {
        annualRequired = shortfall / n;
      } else {
        annualRequired = (shortfall * r) / (Math.pow(1 + r, n) - 1);
      }
    }

    const requiredSIP = Math.max(0, annualRequired / 12);

    // Build Chart Dataset
    const dataPoints: ProjectionDataPoint[] = [];
    let currentBalance = savings;
    for (let yr = 0; yr <= n; yr++) {
      let balanceAtYr = savings * Math.pow(1 + r, yr);
      if (r === 0) {
        balanceAtYr += (annualRequired * yr);
      } else {
        balanceAtYr += annualRequired * ((Math.pow(1 + r, yr) - 1) / r);
      }

      dataPoints.push({
        age: age + yr,
        projected: Math.round(balanceAtYr)
      });
    }

    // Let's project 5 years past retirement for visual flair
    let retiredBalance = dataPoints[dataPoints.length - 1].projected;
    for (let extra = 1; extra <= 5; extra++) {
      // Assuming 4% withdrawal rate during retirement, 7% growth conservatively
      const currentR = 0.07;
      const withdrawal = (corpus * 0.04);
      retiredBalance = (retiredBalance * (1 + currentR)) - withdrawal;
      dataPoints.push({
        age: targetAge + extra,
        projected: Math.round(retiredBalance)
      });
    }

    return {
      corpus,
      yearsLeft,
      requiredSIP: Math.round(requiredSIP),
      data: dataPoints,
      reachedAgeLimit: false
    };

  }, [age, targetAge, monthlyIncome, monthlyExpenses, savings, rate]);

  return (
    <PageWrapper>
      <div className="flex flex-col gap-6 h-full pb-10">
        
        {/* Header Content */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Target Corpus</p>
            <h1 className="hero-number text-primary drop-shadow-sm">
              ${calculated.corpus.toLocaleString()}
            </h1>
          </div>
          <div className="text-left md:text-right">
            <p className="text-xl font-medium tracking-tight">Time to FIRE: {calculated.reachedAgeLimit ? "0" : calculated.yearsLeft} years</p>
            <p className="text-sm text-muted-foreground">Required SIP: ${calculated.requiredSIP.toLocaleString()}/mo</p>
          </div>
        </section>

        {calculated.reachedAgeLimit && (
          <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-lg text-sm font-medium">
            Note: You have reached or surpassed your target retirement age. Projections cannot run backwards.
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-[500px]">
          
          {/* Controls Panel */}
          <Card className="glass-card w-full lg:w-80 shrink-0 h-fit">
            <CardHeader className="pb-4">
              <CardTitle className="font-medium text-lg border-b pb-2">Variables</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="space-y-2 flex-1">
                    <Label className="text-muted-foreground text-xs uppercase tracking-wider">Current Age</Label>
                    <Input type="number" value={age} onChange={e => setAge(Number(e.target.value) || 0)} className="bg-muted/30" />
                  </div>
                  <div className="space-y-2 flex-1">
                    <Label className="text-muted-foreground text-xs uppercase tracking-wider">Target Age</Label>
                    <Input type="number" value={targetAge} onChange={e => setTargetAge(Number(e.target.value) || 0)} className="bg-muted/30" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-muted-foreground text-xs uppercase tracking-wider">Monthly Income</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                    <Input type="number" value={monthlyIncome} onChange={e => setMonthlyIncome(Number(e.target.value) || 0)} className="pl-6 bg-muted/30" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-muted-foreground text-xs uppercase tracking-wider">Monthly Expenses</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                    <Input type="number" value={monthlyExpenses} onChange={e => setMonthlyExpenses(Number(e.target.value) || 0)} className="pl-6 bg-muted/30" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-muted-foreground text-xs uppercase tracking-wider">Current Savings</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                    <Input type="number" value={savings} onChange={e => setSavings(Number(e.target.value) || 0)} className="pl-6 bg-muted/30" />
                  </div>
                </div>

                <div className="space-y-4 pt-2">
                  <div className="flex justify-between">
                    <Label className="text-muted-foreground text-xs uppercase tracking-wider">Expected Return</Label>
                    <span className="text-sm font-medium">{rate}%</span>
                  </div>
                  <Slider 
                    value={[rate]} 
                    min={0} 
                    max={20} 
                    step={0.5} 
                    onValueChange={(val) => setRate(val[0])} 
                    className="py-2"
                  />
                </div>
              </div>

            </CardContent>
          </Card>

          {/* Chart Panel */}
          <Card className="glass-card flex-1 min-h-[400px] flex flex-col">
            <CardHeader>
              <CardTitle className="font-medium text-lg">Portfolio Projection Mapping</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 min-h-[400px]">
              <ProjectionChart data={calculated.data} targetCorpus={calculated.corpus} />
            </CardContent>
          </Card>

        </div>
      </div>
    </PageWrapper>
  );
}
