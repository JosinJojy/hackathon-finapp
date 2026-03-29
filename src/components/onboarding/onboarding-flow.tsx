"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ResultsDashboard } from "./results-dashboard";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ArrowLeft, Loader2 } from "lucide-react";

export type FinancialData = {
  monthlyIncome: number;
  monthlyExpenses: number;
  savings: number;
  investments: number;
  debt: number;
  hasInsurance: boolean;
  insuranceAmount: number;
};

export function OnboardingFlow() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [data, setData] = useState<FinancialData>({
    monthlyIncome: 0,
    monthlyExpenses: 0,
    savings: 0,
    investments: 0,
    debt: 0,
    hasInsurance: false,
    insuranceAmount: 0,
  });

  const nextStep = () => {
    if (step < 5) {
      setDirection(1);
      setStep((s) => s + 1);
    } else if (step === 5) {
      handleComplete();
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setDirection(-1);
      setStep((s) => s - 1);
    }
  };

  const handleComplete = () => {
    setIsAnalyzing(true);
    setDirection(1);
    setStep(6);
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 2500);
  };

  const updateData = (field: keyof FinancialData, value: number | boolean) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
      filter: "blur(4px)",
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      filter: "blur(0px)",
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      opacity: 0,
      filter: "blur(4px)",
    }),
  };

  // If loading or showing results
  if (step === 6) {
    if (isAnalyzing) {
      return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center space-y-6 w-full py-20"
        >
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <h2 className="text-xl font-heading tracking-tight">
            Analyzing your financial health...
          </h2>
          <p className="text-sm text-muted-foreground w-1/2 text-center">
            Aura is running 5 actuarial verifications against your profile.
          </p>
        </motion.div>
      );
    }
    return <ResultsDashboard data={data} />;
  }

  return (
    <div className="w-full flex flex-col gap-8">
      <div className="space-y-4">
        <h1 className="text-3xl tracking-tight font-heading">
          Financial Pulse
        </h1>
        <Progress
          value={(step / 5) * 100}
          className="h-1.5 w-full bg-muted overflow-hidden"
        />
      </div>

      <div className="relative min-h-[350px]">
        <AnimatePresence mode="popLayout" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-full"
          >
            {step === 1 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-2xl font-medium">Income & Expenses</h2>
                  <p className="text-muted-foreground text-sm">
                    Let's set a baseline for your cash flow.
                  </p>
                </div>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">
                      Monthly Net Income
                    </Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                        $
                      </span>
                      <Input
                        type="number"
                        className="pl-7 bg-background text-lg"
                        value={data.monthlyIncome || ""}
                        onChange={(e) =>
                          updateData("monthlyIncome", Number(e.target.value))
                        }
                        placeholder="7500"
                        autoFocus
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">
                      Monthly Core Expenses
                    </Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                        $
                      </span>
                      <Input
                        type="number"
                        className="pl-7 bg-background text-lg"
                        value={data.monthlyExpenses || ""}
                        onChange={(e) =>
                          updateData("monthlyExpenses", Number(e.target.value))
                        }
                        placeholder="4200"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-2xl font-medium">Assets & Liquidity</h2>
                  <p className="text-muted-foreground text-sm">
                    How is your wealth distributed?
                  </p>
                </div>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">
                      Total Cash Savings (Emergency Fund)
                    </Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                        $
                      </span>
                      <Input
                        type="number"
                        className="pl-7 bg-background text-lg"
                        value={data.savings || ""}
                        onChange={(e) =>
                          updateData("savings", Number(e.target.value))
                        }
                        placeholder="25000"
                        autoFocus
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">
                      Total Investment Portfolio (401k, Brokerage)
                    </Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                        $
                      </span>
                      <Input
                        type="number"
                        className="pl-7 bg-background text-lg"
                        value={data.investments || ""}
                        onChange={(e) =>
                          updateData("investments", Number(e.target.value))
                        }
                        placeholder="120000"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-2xl font-medium">Liabilities</h2>
                  <p className="text-muted-foreground text-sm">
                    Debt plays a major role in your trajectory.
                  </p>
                </div>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">
                      Total Outstanding Debt (excluding Primary Mortgage)
                    </Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                        $
                      </span>
                      <Input
                        type="number"
                        className="pl-7 bg-background text-lg"
                        value={data.debt || ""}
                        onChange={(e) =>
                          updateData("debt", Number(e.target.value))
                        }
                        placeholder="18000"
                        autoFocus
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-2xl font-medium">Protection Strategy</h2>
                  <p className="text-muted-foreground text-sm">
                    Ensuring your wealth can survive shocks.
                  </p>
                </div>
                <div className="space-y-6 pt-4">
                  <div className="space-y-3">
                    <Label className="text-muted-foreground">
                      Do you hold active term-life or disability insurance?
                    </Label>
                    <RadioGroup
                      defaultValue={data.hasInsurance ? "yes" : "no"}
                      onValueChange={(val) =>
                        updateData("hasInsurance", val === "yes")
                      }
                      className="flex gap-4"
                    >
                      <div className="flex items-center space-x-2 bg-muted/30 px-4 py-3 rounded-md border border-border w-1/2 hover:border-primary/50 transition-colors cursor-pointer">
                        <RadioGroupItem value="yes" id="r1" />
                        <Label htmlFor="r1" className="cursor-pointer">
                          Yes
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 bg-muted/30 px-4 py-3 rounded-md border border-border w-1/2 hover:border-primary/50 transition-colors cursor-pointer">
                        <RadioGroupItem value="no" id="r2" />
                        <Label htmlFor="r2" className="cursor-pointer">
                          No
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {data.hasInsurance && (
                    <motion.div
                      className="space-y-2"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                    >
                      <Label className="text-muted-foreground">
                        Total Coverage Amount
                      </Label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                          $
                        </span>
                        <Input
                          type="number"
                          className="pl-7 bg-background text-lg"
                          value={data.insuranceAmount || ""}
                          onChange={(e) =>
                            updateData(
                              "insuranceAmount",
                              Number(e.target.value),
                            )
                          }
                          placeholder="500000"
                        />
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-6 text-center py-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto border border-primary/20 mb-6">
                  <ArrowRight className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-3xl font-heading mb-2">
                  Ready to Calculate
                </h2>
                <p className="text-muted-foreground">
                  Aura has collected enough variables to form a statistical
                  picture of your financial resilience.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-border mt-auto">
        <Button
          variant="ghost"
          onClick={prevStep}
          disabled={step === 1}
          className="text-muted-foreground hover:text-foreground group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back
        </Button>

        <Button
          onClick={nextStep}
          className="bg-primary hover:bg-primary/90 text-primary-foreground min-w-[120px] group"
        >
          {step === 5 ? "Calculate" : "Continue"}
          {step !== 5 && (
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          )}
        </Button>
      </div>
    </div>
  );
}
