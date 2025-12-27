import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const CompoundInterest = () => {
  const [principal, setPrincipal] = useState("10000");
  const [rate, setRate] = useState("5");
  const [years, setYears] = useState("10");
  const [compound, setCompound] = useState("12");

  const calculate = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(years);
    const n = parseFloat(compound);

    if (isNaN(p) || isNaN(r) || isNaN(t) || isNaN(n)) return null;

    const amount = p * Math.pow(1 + r / n, n * t);
    const interest = amount - p;

    return {
      amount: amount.toFixed(2),
      interest: interest.toFixed(2),
      growthPercent: ((amount / p - 1) * 100).toFixed(1)
    };
  };

  const result = calculate();

  return (
    <>
      <Helmet>
        <title>Compound Interest Calculator | ToolBox Pro</title>
        <meta name="description" content="Calculate compound interest and investment growth. Free online compound interest calculator." />
      </Helmet>
      <ToolLayout
        title="Compound Interest Calculator"
        description="Calculate compound interest growth"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["compound", "interest", "investment", "growth"]}
      >
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="principal" className="mb-2 block">Principal Amount ($)</Label>
              <Input
                id="principal"
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="rate" className="mb-2 block">Annual Interest Rate (%)</Label>
              <Input
                id="rate"
                type="number"
                step="0.1"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="years" className="mb-2 block">Time Period (Years)</Label>
              <Input
                id="years"
                type="number"
                value={years}
                onChange={(e) => setYears(e.target.value)}
              />
            </div>
            <div>
              <Label className="mb-2 block">Compound Frequency</Label>
              <Select value={compound} onValueChange={setCompound}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Annually</SelectItem>
                  <SelectItem value="2">Semi-Annually</SelectItem>
                  <SelectItem value="4">Quarterly</SelectItem>
                  <SelectItem value="12">Monthly</SelectItem>
                  <SelectItem value="365">Daily</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {result && (
            <div className="grid md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary">${result.amount}</div>
                  <div className="text-sm text-muted-foreground">Final Amount</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-green-500">${result.interest}</div>
                  <div className="text-sm text-muted-foreground">Interest Earned</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary">{result.growthPercent}%</div>
                  <div className="text-sm text-muted-foreground">Total Growth</div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default CompoundInterest;
