import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DollarSign } from "lucide-react";

const PaycheckCalculator = () => {
  const [salary, setSalary] = useState("");
  const [frequency, setFrequency] = useState("yearly");
  const [taxRate, setTaxRate] = useState("25");
  const [deductions, setDeductions] = useState("");
  const [result, setResult] = useState<{
    gross: number;
    tax: number;
    deduction: number;
    net: number;
    perPay: number;
  } | null>(null);

  const calculate = () => {
    let annualSalary = parseFloat(salary);
    if (isNaN(annualSalary)) return;

    if (frequency === "monthly") annualSalary *= 12;
    if (frequency === "biweekly") annualSalary *= 26;
    if (frequency === "weekly") annualSalary *= 52;
    if (frequency === "hourly") annualSalary *= 2080;

    const taxRateNum = parseFloat(taxRate) / 100;
    const annualDeductions = parseFloat(deductions) * 12 || 0;
    const taxableIncome = annualSalary - annualDeductions;
    const annualTax = taxableIncome * taxRateNum;
    const netAnnual = annualSalary - annualTax - annualDeductions;

    setResult({
      gross: Math.round(annualSalary),
      tax: Math.round(annualTax),
      deduction: Math.round(annualDeductions),
      net: Math.round(netAnnual),
      perPay: Math.round(netAnnual / 26)
    });
  };

  return (
    <ToolLayout
      title="Paycheck Calculator"
      description="Calculate your take-home pay after taxes and deductions"
      category="Math & Calculators"
      categoryPath="/category/math"
      keywords={["paycheck calculator", "take home pay", "salary calculator", "net pay"]}
      faqs={[
        { question: "Is this accurate?", answer: "This provides an estimate. Actual take-home depends on specific tax situations." },
        { question: "What deductions should I include?", answer: "Insurance, retirement contributions, HSA, etc." }
      ]}
      howItWorks={[
        { step: 1, title: "Enter Salary", description: "Input your gross pay" },
        { step: 2, title: "Set Tax Rate", description: "Enter estimated tax percentage" },
        { step: 3, title: "Calculate", description: "View your take-home pay" }
      ]}
    >
      <div className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label>Salary/Wage</Label>
            <Input
              type="number"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              placeholder="50000"
              className="mt-2"
            />
          </div>
          <div>
            <Label>Pay Frequency</Label>
            <Select value={frequency} onValueChange={setFrequency}>
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yearly">Yearly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="biweekly">Bi-weekly</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="hourly">Hourly</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Tax Rate (%)</Label>
            <Input
              type="number"
              value={taxRate}
              onChange={(e) => setTaxRate(e.target.value)}
              placeholder="25"
              className="mt-2"
            />
          </div>
          <div>
            <Label>Monthly Deductions ($)</Label>
            <Input
              type="number"
              value={deductions}
              onChange={(e) => setDeductions(e.target.value)}
              placeholder="500"
              className="mt-2"
            />
          </div>
        </div>

        <Button onClick={calculate} className="w-full">
          <DollarSign className="w-4 h-4 mr-2" />
          Calculate Paycheck
        </Button>

        {result && (
          <div className="space-y-4">
            <div className="p-6 bg-primary/10 rounded-lg text-center">
              <p className="text-sm text-muted-foreground mb-1">Take Home (Per Pay Period)</p>
              <p className="text-4xl font-bold text-primary">${result.perPay.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">bi-weekly</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 bg-secondary/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Annual Gross</p>
                <p className="text-2xl font-bold">${result.gross.toLocaleString()}</p>
              </div>
              <div className="p-4 bg-secondary/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Annual Tax</p>
                <p className="text-2xl font-bold text-destructive">-${result.tax.toLocaleString()}</p>
              </div>
              <div className="p-4 bg-secondary/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Annual Deductions</p>
                <p className="text-2xl font-bold text-destructive">-${result.deduction.toLocaleString()}</p>
              </div>
              <div className="p-4 bg-secondary/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Annual Net</p>
                <p className="text-2xl font-bold text-primary">${result.net.toLocaleString()}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default PaycheckCalculator;
