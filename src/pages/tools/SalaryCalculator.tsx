import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const SalaryCalculator = () => {
  const [amount, setAmount] = useState("50000");
  const [period, setPeriod] = useState("yearly");

  const calculate = () => {
    const num = parseFloat(amount);
    if (isNaN(num)) return null;

    let yearly: number;
    switch (period) {
      case "hourly": yearly = num * 2080; break;
      case "daily": yearly = num * 260; break;
      case "weekly": yearly = num * 52; break;
      case "biweekly": yearly = num * 26; break;
      case "monthly": yearly = num * 12; break;
      default: yearly = num;
    }

    return {
      hourly: (yearly / 2080).toFixed(2),
      daily: (yearly / 260).toFixed(2),
      weekly: (yearly / 52).toFixed(2),
      biweekly: (yearly / 26).toFixed(2),
      monthly: (yearly / 12).toFixed(2),
      yearly: yearly.toFixed(2)
    };
  };

  const result = calculate();

  return (
    <>
      <Helmet>
        <title>Salary Calculator - Convert Hourly to Annual | ToolBox Pro</title>
        <meta name="description" content="Convert between hourly, weekly, monthly and yearly salary. Free online salary calculator." />
      </Helmet>
      <ToolLayout
        title="Salary Calculator"
        description="Convert between salary periods"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["salary", "hourly", "annual", "income"]}
      >
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="amount" className="mb-2 block">Amount ($)</Label>
              <Input
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <div>
              <Label className="mb-2 block">Period</Label>
              <Select value={period} onValueChange={setPeriod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hourly">Hourly</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="biweekly">Bi-Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {result && (
            <div className="grid md:grid-cols-3 gap-3">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary">${result.hourly}</div>
                  <div className="text-sm text-muted-foreground">Hourly</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary">${result.daily}</div>
                  <div className="text-sm text-muted-foreground">Daily</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary">${result.weekly}</div>
                  <div className="text-sm text-muted-foreground">Weekly</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary">${result.biweekly}</div>
                  <div className="text-sm text-muted-foreground">Bi-Weekly</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary">${result.monthly}</div>
                  <div className="text-sm text-muted-foreground">Monthly</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary">${result.yearly}</div>
                  <div className="text-sm text-muted-foreground">Yearly</div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default SalaryCalculator;
