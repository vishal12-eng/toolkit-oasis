import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const LoanCalculator = () => {
  const [principal, setPrincipal] = useState("100000");
  const [rate, setRate] = useState("5");
  const [years, setYears] = useState("30");

  const calculate = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100 / 12;
    const n = parseFloat(years) * 12;

    if (isNaN(p) || isNaN(r) || isNaN(n) || r === 0) return null;

    const monthly = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = monthly * n;
    const interest = total - p;

    return {
      monthly: monthly.toFixed(2),
      total: total.toFixed(2),
      interest: interest.toFixed(2)
    };
  };

  const result = calculate();

  return (
    <>
      <Helmet>
        <title>Loan Calculator - Calculate Monthly Payments | ToolBox Pro</title>
        <meta name="description" content="Calculate loan payments, interest, and total cost. Free online loan calculator." />
      </Helmet>
      <ToolLayout
        title="Loan Calculator"
        description="Calculate loan payments and interest"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["loan", "mortgage", "payment", "interest"]}
      >
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="principal" className="mb-2 block">Loan Amount ($)</Label>
              <Input
                id="principal"
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="rate" className="mb-2 block">Interest Rate (%)</Label>
              <Input
                id="rate"
                type="number"
                step="0.1"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="years" className="mb-2 block">Loan Term (Years)</Label>
              <Input
                id="years"
                type="number"
                value={years}
                onChange={(e) => setYears(e.target.value)}
              />
            </div>
          </div>

          {result && (
            <div className="grid md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary">${result.monthly}</div>
                  <div className="text-sm text-muted-foreground">Monthly Payment</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary">${result.total}</div>
                  <div className="text-sm text-muted-foreground">Total Payment</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-red-500">${result.interest}</div>
                  <div className="text-sm text-muted-foreground">Total Interest</div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default LoanCalculator;
