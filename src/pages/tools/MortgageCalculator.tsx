import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, DollarSign, Percent, Calendar } from "lucide-react";

const MortgageCalculator = () => {
  const [principal, setPrincipal] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [loanTerm, setLoanTerm] = useState("");
  const [downPayment, setDownPayment] = useState("");
  const [results, setResults] = useState<any>(null);

  const calculate = () => {
    const p = parseFloat(principal) - parseFloat(downPayment || "0");
    const r = parseFloat(interestRate) / 100 / 12;
    const n = parseFloat(loanTerm) * 12;

    if (isNaN(p) || isNaN(r) || isNaN(n) || p <= 0 || r <= 0 || n <= 0) return;

    const monthlyPayment = p * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = monthlyPayment * n;
    const totalInterest = totalPayment - p;

    setResults({
      monthlyPayment: monthlyPayment.toFixed(2),
      totalPayment: totalPayment.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
      loanAmount: p.toFixed(2)
    });
  };

  return (
    <>
      <Helmet>
        <title>Mortgage Calculator | ToolBox Pro</title>
        <meta name="description" content="Calculate monthly mortgage payments, total interest, and more. Plan your home purchase with our mortgage calculator." />
      </Helmet>
      <ToolLayout
        title="Mortgage Calculator"
        description="Calculate monthly mortgage payments and total costs"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["mortgage", "loan", "house", "calculator"]}
      >
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="principal" className="mb-2 block flex items-center gap-2">
                <Home className="h-4 w-4" /> Home Price
              </Label>
              <Input
                id="principal"
                type="number"
                placeholder="300000"
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="downPayment" className="mb-2 block flex items-center gap-2">
                <DollarSign className="h-4 w-4" /> Down Payment
              </Label>
              <Input
                id="downPayment"
                type="number"
                placeholder="60000"
                value={downPayment}
                onChange={(e) => setDownPayment(e.target.value)}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="interestRate" className="mb-2 block flex items-center gap-2">
                <Percent className="h-4 w-4" /> Interest Rate (%)
              </Label>
              <Input
                id="interestRate"
                type="number"
                step="0.1"
                placeholder="6.5"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="loanTerm" className="mb-2 block flex items-center gap-2">
                <Calendar className="h-4 w-4" /> Loan Term (Years)
              </Label>
              <Input
                id="loanTerm"
                type="number"
                placeholder="30"
                value={loanTerm}
                onChange={(e) => setLoanTerm(e.target.value)}
              />
            </div>
          </div>

          <Button onClick={calculate} className="w-full">Calculate Mortgage</Button>

          {results && (
            <div className="grid sm:grid-cols-2 gap-4">
              <Card className="border-primary">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Monthly Payment</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-primary">${results.monthlyPayment}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Loan Amount</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">${results.loanAmount}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Total Interest</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-orange-500">${results.totalInterest}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Total Payment</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">${results.totalPayment}</p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default MortgageCalculator;
