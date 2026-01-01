import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, DollarSign, Percent, Calendar } from "lucide-react";

const InvestmentCalculator = () => {
  const [initialInvestment, setInitialInvestment] = useState("");
  const [monthlyContribution, setMonthlyContribution] = useState("");
  const [annualReturn, setAnnualReturn] = useState("");
  const [years, setYears] = useState("");
  const [compoundFrequency, setCompoundFrequency] = useState("12");
  const [results, setResults] = useState<any>(null);

  const calculate = () => {
    const principal = parseFloat(initialInvestment) || 0;
    const monthly = parseFloat(monthlyContribution) || 0;
    const rate = parseFloat(annualReturn) / 100;
    const time = parseFloat(years);
    const n = parseFloat(compoundFrequency);

    if (isNaN(rate) || isNaN(time) || time <= 0) return;

    // Future value of initial investment
    const fvInitial = principal * Math.pow(1 + rate / n, n * time);

    // Future value of monthly contributions
    const monthlyRate = rate / 12;
    const months = time * 12;
    const fvContributions = monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);

    const totalValue = fvInitial + fvContributions;
    const totalContributed = principal + (monthly * months);
    const totalEarnings = totalValue - totalContributed;
    const percentageGain = totalContributed > 0 ? ((totalValue - totalContributed) / totalContributed) * 100 : 0;

    setResults({
      totalValue: totalValue.toFixed(2),
      totalContributed: totalContributed.toFixed(2),
      totalEarnings: totalEarnings.toFixed(2),
      percentageGain: percentageGain.toFixed(1)
    });
  };

  return (
    <>
      <Helmet>
        <title>Investment Calculator | ToolBox Pro</title>
        <meta name="description" content="Calculate investment growth with compound interest. See how your money grows over time with regular contributions." />
      </Helmet>
      <ToolLayout
        title="Investment Calculator"
        description="Calculate investment growth with compound interest"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["investment", "compound", "interest", "calculator"]}
      >
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="initial" className="mb-2 block flex items-center gap-2">
                <DollarSign className="h-4 w-4" /> Initial Investment
              </Label>
              <Input
                id="initial"
                type="number"
                placeholder="10000"
                value={initialInvestment}
                onChange={(e) => setInitialInvestment(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="monthly" className="mb-2 block">Monthly Contribution</Label>
              <Input
                id="monthly"
                type="number"
                placeholder="500"
                value={monthlyContribution}
                onChange={(e) => setMonthlyContribution(e.target.value)}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="return" className="mb-2 block flex items-center gap-2">
                <Percent className="h-4 w-4" /> Annual Return (%)
              </Label>
              <Input
                id="return"
                type="number"
                step="0.1"
                placeholder="8"
                value={annualReturn}
                onChange={(e) => setAnnualReturn(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="years" className="mb-2 block flex items-center gap-2">
                <Calendar className="h-4 w-4" /> Investment Period (Years)
              </Label>
              <Input
                id="years"
                type="number"
                placeholder="10"
                value={years}
                onChange={(e) => setYears(e.target.value)}
              />
            </div>
          </div>

          <div>
            <Label className="mb-2 block">Compound Frequency</Label>
            <Select value={compoundFrequency} onValueChange={setCompoundFrequency}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Annually</SelectItem>
                <SelectItem value="2">Semi-annually</SelectItem>
                <SelectItem value="4">Quarterly</SelectItem>
                <SelectItem value="12">Monthly</SelectItem>
                <SelectItem value="365">Daily</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={calculate} className="w-full">Calculate Investment</Button>

          {results && (
            <div className="grid sm:grid-cols-2 gap-4">
              <Card className="border-primary">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" /> Final Value
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-primary">${Number(results.totalValue).toLocaleString()}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Total Contributed</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">${Number(results.totalContributed).toLocaleString()}</p>
                </CardContent>
              </Card>
              <Card className="border-green-500">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Total Earnings</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-green-500">${Number(results.totalEarnings).toLocaleString()}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Percentage Gain</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{results.percentageGain}%</p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default InvestmentCalculator;
