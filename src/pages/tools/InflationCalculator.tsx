import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingDown, DollarSign, Calendar, Percent } from "lucide-react";

const InflationCalculator = () => {
  const [amount, setAmount] = useState("");
  const [inflationRate, setInflationRate] = useState("3");
  const [years, setYears] = useState("");
  const [results, setResults] = useState<any>(null);

  const calculate = () => {
    const value = parseFloat(amount);
    const rate = parseFloat(inflationRate) / 100;
    const time = parseFloat(years);

    if (isNaN(value) || isNaN(rate) || isNaN(time)) return;

    // Future value needed to maintain purchasing power
    const futureValue = value * Math.pow(1 + rate, time);
    
    // Present value of future amount (purchasing power loss)
    const purchasingPower = value / Math.pow(1 + rate, time);
    
    const totalInflation = ((futureValue - value) / value) * 100;
    const purchasingPowerLoss = ((value - purchasingPower) / value) * 100;

    setResults({
      futureValue: futureValue.toFixed(2),
      purchasingPower: purchasingPower.toFixed(2),
      totalInflation: totalInflation.toFixed(2),
      purchasingPowerLoss: purchasingPowerLoss.toFixed(2)
    });
  };

  return (
    <>
      <Helmet>
        <title>Inflation Calculator | ToolBox Pro</title>
        <meta name="description" content="Calculate inflation impact on your money. See how inflation affects purchasing power over time." />
      </Helmet>
      <ToolLayout
        title="Inflation Calculator"
        description="Calculate how inflation affects your money over time"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["inflation", "money", "purchasing power", "calculator"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="amount" className="mb-2 block flex items-center gap-2">
              <DollarSign className="h-4 w-4" /> Current Amount
            </Label>
            <Input
              id="amount"
              type="number"
              placeholder="1000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="rate" className="mb-2 block flex items-center gap-2">
                <Percent className="h-4 w-4" /> Annual Inflation Rate (%)
              </Label>
              <Input
                id="rate"
                type="number"
                step="0.1"
                placeholder="3"
                value={inflationRate}
                onChange={(e) => setInflationRate(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="years" className="mb-2 block flex items-center gap-2">
                <Calendar className="h-4 w-4" /> Number of Years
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

          <Button onClick={calculate} className="w-full">Calculate Inflation Impact</Button>

          {results && (
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Card className="border-orange-500">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <TrendingDown className="h-4 w-4" /> Future Purchasing Power
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-orange-500">${results.purchasingPower}</p>
                    <p className="text-xs text-muted-foreground">
                      Your ${amount} today will have the buying power of ${results.purchasingPower}
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-primary">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Amount Needed in Future</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-primary">${results.futureValue}</p>
                    <p className="text-xs text-muted-foreground">
                      To maintain the same purchasing power
                    </p>
                  </CardContent>
                </Card>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Total Inflation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">{results.totalInflation}%</p>
                    <p className="text-xs text-muted-foreground">Cumulative over {years} years</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Purchasing Power Loss</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-red-500">{results.purchasingPowerLoss}%</p>
                    <p className="text-xs text-muted-foreground">Value erosion</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default InflationCalculator;
