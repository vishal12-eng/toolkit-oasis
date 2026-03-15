import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, TrendingUp, Calendar, DollarSign } from "lucide-react";

const SavingsGoalCalculator = () => {
  const [goalAmount, setGoalAmount] = useState("10000");
  const [currentSavings, setCurrentSavings] = useState("1000");
  const [monthlyContribution, setMonthlyContribution] = useState("500");
  const [interestRate, setInterestRate] = useState("5");
  const [calculationType, setCalculationType] = useState<"months" | "contribution">("months");
  const [targetMonths, setTargetMonths] = useState("24");

  const calculateMonthsToGoal = () => {
    const goal = parseFloat(goalAmount);
    const current = parseFloat(currentSavings);
    const monthly = parseFloat(monthlyContribution);
    const rate = parseFloat(interestRate) / 100 / 12;

    if (isNaN(goal) || isNaN(current) || isNaN(monthly) || monthly <= 0) return null;

    let balance = current;
    let months = 0;
    const maxMonths = 600; // 50 years max

    while (balance < goal && months < maxMonths) {
      balance = balance * (1 + rate) + monthly;
      months++;
    }

    if (months >= maxMonths) return null;

    const totalContributed = current + (monthly * months);
    const interestEarned = balance - totalContributed;

    return {
      months,
      years: Math.floor(months / 12),
      remainingMonths: months % 12,
      finalBalance: balance.toFixed(2),
      totalContributed: totalContributed.toFixed(2),
      interestEarned: interestEarned.toFixed(2)
    };
  };

  const calculateRequiredContribution = () => {
    const goal = parseFloat(goalAmount);
    const current = parseFloat(currentSavings);
    const months = parseFloat(targetMonths);
    const rate = parseFloat(interestRate) / 100 / 12;

    if (isNaN(goal) || isNaN(current) || isNaN(months) || months <= 0) return null;

    // Formula: PMT = (FV - PV * (1 + r)^n) / (((1 + r)^n - 1) / r)
    const futureValueOfCurrent = current * Math.pow(1 + rate, months);
    const amountNeeded = goal - futureValueOfCurrent;
    
    let requiredMonthly: number;
    if (rate === 0) {
      requiredMonthly = amountNeeded / months;
    } else {
      const factor = (Math.pow(1 + rate, months) - 1) / rate;
      requiredMonthly = amountNeeded / factor;
    }

    if (requiredMonthly < 0) requiredMonthly = 0;

    const totalContributed = current + (requiredMonthly * months);
    const interestEarned = goal - totalContributed;

    return {
      requiredMonthly: Math.max(0, requiredMonthly).toFixed(2),
      totalContributed: totalContributed.toFixed(2),
      interestEarned: Math.max(0, interestEarned).toFixed(2),
      weeklySavings: (requiredMonthly / 4.33).toFixed(2),
      dailySavings: (requiredMonthly / 30).toFixed(2)
    };
  };

  const monthsResult = calculationType === "months" ? calculateMonthsToGoal() : null;
  const contributionResult = calculationType === "contribution" ? calculateRequiredContribution() : null;

  return (
    <>
      <Helmet>
        <title>Savings Goal Calculator - Plan Your Financial Goals | Toolnix</title>
        <meta name="description" content="Calculate how long it takes to reach your savings goal or how much you need to save monthly. Free savings calculator with compound interest." />
        <link rel="canonical" href="https://toolnix.scalestacktechnologies.online/tools/savings-goal-calculator" />
      </Helmet>
      <ToolLayout
        title="Savings Goal Calculator"
        description="Plan your savings and calculate how to reach your financial goals with compound interest"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["savings calculator", "goal calculator", "financial planning", "compound interest"]}
      >
        <div className="space-y-6">
          {/* Calculation Type Toggle */}
          <div className="flex gap-2">
            <Button
              variant={calculationType === "months" ? "default" : "outline"}
              onClick={() => setCalculationType("months")}
              className="flex-1"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Calculate Time to Goal
            </Button>
            <Button
              variant={calculationType === "contribution" ? "default" : "outline"}
              onClick={() => setCalculationType("contribution")}
              className="flex-1"
            >
              <DollarSign className="w-4 h-4 mr-2" />
              Calculate Required Savings
            </Button>
          </div>

          {/* Input Fields */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="goal" className="mb-2 block flex items-center gap-2">
                <Target className="w-4 h-4" /> Savings Goal ($)
              </Label>
              <Input
                id="goal"
                type="number"
                value={goalAmount}
                onChange={(e) => setGoalAmount(e.target.value)}
                placeholder="10000"
              />
            </div>
            <div>
              <Label htmlFor="current" className="mb-2 block">Current Savings ($)</Label>
              <Input
                id="current"
                type="number"
                value={currentSavings}
                onChange={(e) => setCurrentSavings(e.target.value)}
                placeholder="1000"
              />
            </div>
            {calculationType === "months" ? (
              <div>
                <Label htmlFor="monthly" className="mb-2 block">Monthly Contribution ($)</Label>
                <Input
                  id="monthly"
                  type="number"
                  value={monthlyContribution}
                  onChange={(e) => setMonthlyContribution(e.target.value)}
                  placeholder="500"
                />
              </div>
            ) : (
              <div>
                <Label htmlFor="targetMonths" className="mb-2 block">Target Timeline (Months)</Label>
                <Input
                  id="targetMonths"
                  type="number"
                  value={targetMonths}
                  onChange={(e) => setTargetMonths(e.target.value)}
                  placeholder="24"
                />
              </div>
            )}
            <div>
              <Label htmlFor="rate" className="mb-2 block flex items-center gap-2">
                <TrendingUp className="w-4 h-4" /> Annual Interest Rate (%)
              </Label>
              <Input
                id="rate"
                type="number"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
                placeholder="5"
              />
            </div>
          </div>

          {/* Results - Time to Goal */}
          {calculationType === "months" && monthsResult && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Time to Reach Your Goal</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <Card className="border-primary/20">
                  <CardContent className="p-6 text-center">
                    <Calendar className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <div className="text-3xl font-bold text-primary">
                      {monthsResult.years > 0 ? `${monthsResult.years}y ${monthsResult.remainingMonths}m` : `${monthsResult.months} months`}
                    </div>
                    <div className="text-sm text-muted-foreground">Time to Goal</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <DollarSign className="w-8 h-8 mx-auto mb-2 text-green-500" />
                    <div className="text-3xl font-bold text-green-500">${monthsResult.totalContributed}</div>
                    <div className="text-sm text-muted-foreground">Total Contributed</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="w-8 h-8 mx-auto mb-2 text-accent" />
                    <div className="text-3xl font-bold text-accent">${monthsResult.interestEarned}</div>
                    <div className="text-sm text-muted-foreground">Interest Earned</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Results - Required Contribution */}
          {calculationType === "contribution" && contributionResult && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Required Savings to Reach Goal</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <Card className="border-primary/20">
                  <CardContent className="p-6 text-center">
                    <DollarSign className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <div className="text-3xl font-bold text-primary">${contributionResult.requiredMonthly}</div>
                    <div className="text-sm text-muted-foreground">Monthly Savings Needed</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-2xl font-bold text-foreground">${contributionResult.weeklySavings}</div>
                    <div className="text-sm text-muted-foreground">Weekly</div>
                    <div className="text-lg font-semibold text-muted-foreground mt-2">${contributionResult.dailySavings}/day</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="w-8 h-8 mx-auto mb-2 text-green-500" />
                    <div className="text-3xl font-bold text-green-500">${contributionResult.interestEarned}</div>
                    <div className="text-sm text-muted-foreground">Interest You'll Earn</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Tips Section */}
          <Card className="bg-muted/30">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3">💡 Savings Tips</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Set up automatic transfers to make saving effortless</li>
                <li>• Consider high-yield savings accounts for better interest rates</li>
                <li>• Review and adjust your goal periodically as circumstances change</li>
                <li>• Start small - even $50/month adds up over time with compound interest</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default SavingsGoalCalculator;
