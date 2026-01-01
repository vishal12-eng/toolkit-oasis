import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Percent, Receipt, Calculator } from "lucide-react";

const TaxCalculator = () => {
  const [income, setIncome] = useState("");
  const [taxRate, setTaxRate] = useState("");
  const [deductions, setDeductions] = useState("");
  const [results, setResults] = useState<any>(null);

  const calculateSimpleTax = () => {
    const incomeAmount = parseFloat(income) || 0;
    const rate = parseFloat(taxRate) || 0;
    const deductionsAmount = parseFloat(deductions) || 0;

    const taxableIncome = Math.max(0, incomeAmount - deductionsAmount);
    const taxOwed = taxableIncome * (rate / 100);
    const afterTaxIncome = incomeAmount - taxOwed;
    const effectiveRate = incomeAmount > 0 ? (taxOwed / incomeAmount) * 100 : 0;

    setResults({
      taxableIncome: taxableIncome.toFixed(2),
      taxOwed: taxOwed.toFixed(2),
      afterTaxIncome: afterTaxIncome.toFixed(2),
      effectiveRate: effectiveRate.toFixed(2),
      monthlyAfterTax: (afterTaxIncome / 12).toFixed(2)
    });
  };

  return (
    <>
      <Helmet>
        <title>Tax Calculator | ToolBox Pro</title>
        <meta name="description" content="Calculate your income tax. Estimate taxes owed based on income, tax rate, and deductions." />
      </Helmet>
      <ToolLayout
        title="Tax Calculator"
        description="Estimate your income tax and after-tax income"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["tax", "income", "deductions", "calculator"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="income" className="mb-2 block flex items-center gap-2">
              <DollarSign className="h-4 w-4" /> Annual Income
            </Label>
            <Input
              id="income"
              type="number"
              placeholder="75000"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="taxRate" className="mb-2 block flex items-center gap-2">
                <Percent className="h-4 w-4" /> Tax Rate (%)
              </Label>
              <Input
                id="taxRate"
                type="number"
                step="0.1"
                placeholder="22"
                value={taxRate}
                onChange={(e) => setTaxRate(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="deductions" className="mb-2 block flex items-center gap-2">
                <Receipt className="h-4 w-4" /> Deductions
              </Label>
              <Input
                id="deductions"
                type="number"
                placeholder="12950"
                value={deductions}
                onChange={(e) => setDeductions(e.target.value)}
              />
            </div>
          </div>

          <Button onClick={calculateSimpleTax} className="w-full">Calculate Tax</Button>

          {results && (
            <div className="grid sm:grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Calculator className="h-4 w-4" /> Taxable Income
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">${Number(results.taxableIncome).toLocaleString()}</p>
                </CardContent>
              </Card>
              <Card className="border-orange-500">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Tax Owed</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-orange-500">${Number(results.taxOwed).toLocaleString()}</p>
                </CardContent>
              </Card>
              <Card className="border-green-500">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">After-Tax Income</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-green-500">${Number(results.afterTaxIncome).toLocaleString()}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Effective Tax Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{results.effectiveRate}%</p>
                </CardContent>
              </Card>
              <Card className="sm:col-span-2">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Monthly Take-Home Pay</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-primary">${Number(results.monthlyAfterTax).toLocaleString()}</p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default TaxCalculator;
