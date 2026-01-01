import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Landmark, TrendingUp, Calendar, PiggyBank } from "lucide-react";

const RetirementCalculator = () => {
  const [currentAge, setCurrentAge] = useState("");
  const [retirementAge, setRetirementAge] = useState("");
  const [currentSavings, setCurrentSavings] = useState("");
  const [monthlyContribution, setMonthlyContribution] = useState("");
  const [annualReturn, setAnnualReturn] = useState("7");
  const [results, setResults] = useState<any>(null);

  const calculate = () => {
    const age = parseFloat(currentAge);
    const retAge = parseFloat(retirementAge);
    const savings = parseFloat(currentSavings) || 0;
    const monthly = parseFloat(monthlyContribution) || 0;
    const rate = parseFloat(annualReturn) / 100;

    if (isNaN(age) || isNaN(retAge) || retAge <= age) return;

    const yearsToRetirement = retAge - age;
    const monthsToRetirement = yearsToRetirement * 12;
    const monthlyRate = rate / 12;

    // Future value of current savings
    const fvCurrentSavings = savings * Math.pow(1 + rate, yearsToRetirement);

    // Future value of monthly contributions
    const fvContributions = monthly * ((Math.pow(1 + monthlyRate, monthsToRetirement) - 1) / monthlyRate);

    const totalSavings = fvCurrentSavings + fvContributions;
    const totalContributed = savings + (monthly * monthsToRetirement);
    const totalEarnings = totalSavings - totalContributed;

    // 4% withdrawal rule for monthly income
    const monthlyRetirementIncome = (totalSavings * 0.04) / 12;

    setResults({
      totalSavings: totalSavings.toFixed(2),
      totalContributed: totalContributed.toFixed(2),
      totalEarnings: totalEarnings.toFixed(2),
      monthlyIncome: monthlyRetirementIncome.toFixed(2),
      yearsToRetirement
    });
  };

  return (
    <>
      <Helmet>
        <title>Retirement Calculator | ToolBox Pro</title>
        <meta name="description" content="Plan your retirement with our calculator. Estimate your retirement savings based on contributions and investment returns." />
      </Helmet>
      <ToolLayout
        title="Retirement Calculator"
        description="Estimate your retirement savings and monthly income"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["retirement", "savings", "pension", "calculator"]}
      >
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="currentAge" className="mb-2 block">Current Age</Label>
              <Input
                id="currentAge"
                type="number"
                placeholder="30"
                value={currentAge}
                onChange={(e) => setCurrentAge(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="retirementAge" className="mb-2 block">Retirement Age</Label>
              <Input
                id="retirementAge"
                type="number"
                placeholder="65"
                value={retirementAge}
                onChange={(e) => setRetirementAge(e.target.value)}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="currentSavings" className="mb-2 block">Current Savings ($)</Label>
              <Input
                id="currentSavings"
                type="number"
                placeholder="50000"
                value={currentSavings}
                onChange={(e) => setCurrentSavings(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="monthlyContribution" className="mb-2 block">Monthly Contribution ($)</Label>
              <Input
                id="monthlyContribution"
                type="number"
                placeholder="500"
                value={monthlyContribution}
                onChange={(e) => setMonthlyContribution(e.target.value)}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="annualReturn" className="mb-2 block">Expected Annual Return (%)</Label>
            <Input
              id="annualReturn"
              type="number"
              step="0.1"
              placeholder="7"
              value={annualReturn}
              onChange={(e) => setAnnualReturn(e.target.value)}
            />
          </div>

          <Button onClick={calculate} className="w-full">Calculate Retirement</Button>

          {results && (
            <div className="grid sm:grid-cols-2 gap-4">
              <Card className="border-primary">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Landmark className="h-4 w-4" /> Total at Retirement
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-primary">${Number(results.totalSavings).toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">in {results.yearsToRetirement} years</p>
                </CardContent>
              </Card>
              <Card className="border-green-500">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Calendar className="h-4 w-4" /> Monthly Income
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-green-500">${Number(results.monthlyIncome).toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">4% withdrawal rule</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <PiggyBank className="h-4 w-4" /> Total Contributed
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">${Number(results.totalContributed).toLocaleString()}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" /> Investment Earnings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-orange-500">${Number(results.totalEarnings).toLocaleString()}</p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default RetirementCalculator;
