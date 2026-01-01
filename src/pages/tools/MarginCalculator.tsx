import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Percent, TrendingUp } from "lucide-react";

const MarginCalculator = () => {
  const [cost, setCost] = useState("");
  const [revenue, setRevenue] = useState("");
  const [results, setResults] = useState<any>(null);

  const calculate = () => {
    const costValue = parseFloat(cost);
    const revenueValue = parseFloat(revenue);

    if (isNaN(costValue) || isNaN(revenueValue)) return;

    const profit = revenueValue - costValue;
    const profitMargin = revenueValue > 0 ? (profit / revenueValue) * 100 : 0;
    const markup = costValue > 0 ? (profit / costValue) * 100 : 0;

    setResults({
      profit: profit.toFixed(2),
      profitMargin: profitMargin.toFixed(2),
      markup: markup.toFixed(2),
      isProfitable: profit > 0
    });
  };

  return (
    <>
      <Helmet>
        <title>Profit Margin Calculator | ToolBox Pro</title>
        <meta name="description" content="Calculate profit margin and markup. Determine your profitability from cost and revenue figures." />
      </Helmet>
      <ToolLayout
        title="Profit Margin Calculator"
        description="Calculate profit margin, markup, and profitability"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["margin", "profit", "markup", "calculator"]}
      >
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="cost" className="mb-2 block flex items-center gap-2">
                <DollarSign className="h-4 w-4" /> Cost
              </Label>
              <Input
                id="cost"
                type="number"
                step="0.01"
                placeholder="50.00"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="revenue" className="mb-2 block flex items-center gap-2">
                <TrendingUp className="h-4 w-4" /> Revenue/Selling Price
              </Label>
              <Input
                id="revenue"
                type="number"
                step="0.01"
                placeholder="100.00"
                value={revenue}
                onChange={(e) => setRevenue(e.target.value)}
              />
            </div>
          </div>

          <Button onClick={calculate} className="w-full">Calculate Margin</Button>

          {results && (
            <div className="grid sm:grid-cols-3 gap-4">
              <Card className={results.isProfitable ? "border-green-500" : "border-red-500"}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <DollarSign className="h-4 w-4" /> Profit
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className={`text-2xl font-bold ${results.isProfitable ? "text-green-500" : "text-red-500"}`}>
                    ${results.profit}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Percent className="h-4 w-4" /> Profit Margin
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{results.profitMargin}%</p>
                  <p className="text-xs text-muted-foreground">of revenue</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Markup</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{results.markup}%</p>
                  <p className="text-xs text-muted-foreground">of cost</p>
                </CardContent>
              </Card>
            </div>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Margin vs Markup</CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <p><strong>Profit Margin:</strong> Profit as a percentage of selling price (revenue). Shows what portion of revenue is profit.</p>
              <p><strong>Markup:</strong> Profit as a percentage of cost. Shows how much you add to the cost to get the selling price.</p>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default MarginCalculator;
