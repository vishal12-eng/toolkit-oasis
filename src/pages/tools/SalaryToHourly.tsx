import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Clock, Calendar } from "lucide-react";

const SalaryToHourly = () => {
  const [salary, setSalary] = useState("");
  const [period, setPeriod] = useState("annual");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [weeksPerYear, setWeeksPerYear] = useState("52");
  const [results, setResults] = useState<any>(null);

  const calculate = () => {
    const sal = parseFloat(salary);
    const hours = parseFloat(hoursPerWeek);
    const weeks = parseFloat(weeksPerYear);
    
    if (isNaN(sal) || isNaN(hours) || isNaN(weeks)) return;

    let annualSalary = sal;
    if (period === "monthly") annualSalary = sal * 12;
    else if (period === "weekly") annualSalary = sal * weeks;
    else if (period === "biweekly") annualSalary = sal * 26;

    const hourlyRate = annualSalary / (hours * weeks);
    const dailyRate = hourlyRate * (hours / 5);
    const weeklyRate = hourlyRate * hours;
    const monthlyRate = annualSalary / 12;

    setResults({
      hourly: hourlyRate.toFixed(2),
      daily: dailyRate.toFixed(2),
      weekly: weeklyRate.toFixed(2),
      biweekly: (weeklyRate * 2).toFixed(2),
      monthly: monthlyRate.toFixed(2),
      annual: annualSalary.toFixed(2)
    });
  };

  return (
    <>
      <Helmet>
        <title>Salary to Hourly Calculator | ToolBox Pro</title>
        <meta name="description" content="Convert salary to hourly rate. Calculate your hourly wage from annual, monthly, or weekly salary." />
      </Helmet>
      <ToolLayout
        title="Salary to Hourly Calculator"
        description="Convert salary to hourly rate and vice versa"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["salary", "hourly", "wage", "calculator"]}
      >
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="salary" className="mb-2 block">Salary Amount</Label>
              <Input
                id="salary"
                type="number"
                placeholder="50000"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
              />
            </div>
            <div>
              <Label className="mb-2 block">Pay Period</Label>
              <Select value={period} onValueChange={setPeriod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="annual">Annual</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="biweekly">Bi-weekly</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="hours" className="mb-2 block">Hours per Week</Label>
              <Input
                id="hours"
                type="number"
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="weeks" className="mb-2 block">Weeks per Year</Label>
              <Input
                id="weeks"
                type="number"
                value={weeksPerYear}
                onChange={(e) => setWeeksPerYear(e.target.value)}
              />
            </div>
          </div>

          <Button onClick={calculate} className="w-full">Calculate</Button>

          {results && (
            <div className="grid sm:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Clock className="h-4 w-4" /> Hourly
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">${results.hourly}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Calendar className="h-4 w-4" /> Daily
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">${results.daily}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <DollarSign className="h-4 w-4" /> Weekly
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">${results.weekly}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Bi-weekly</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">${results.biweekly}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Monthly</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">${results.monthly}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Annual</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">${results.annual}</p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default SalaryToHourly;
