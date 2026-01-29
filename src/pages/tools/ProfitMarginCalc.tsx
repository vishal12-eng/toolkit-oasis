import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Calculator, TrendingUp, DollarSign } from "lucide-react";

const ProfitMarginCalc = () => {
  const [cost, setCost] = useState("");
  const [revenue, setRevenue] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [desiredMargin, setDesiredMargin] = useState("");

  const calculateMargins = () => {
    const costNum = parseFloat(cost);
    const revenueNum = parseFloat(revenue);
    
    if (isNaN(costNum) || isNaN(revenueNum) || costNum < 0 || revenueNum < 0) {
      return null;
    }

    const grossProfit = revenueNum - costNum;
    const grossMargin = revenueNum > 0 ? (grossProfit / revenueNum) * 100 : 0;
    const markup = costNum > 0 ? (grossProfit / costNum) * 100 : 0;

    return {
      grossProfit,
      grossMargin,
      markup,
    };
  };

  const calculatePriceFromMargin = () => {
    const costNum = parseFloat(sellingPrice);
    const marginNum = parseFloat(desiredMargin);
    
    if (isNaN(costNum) || isNaN(marginNum) || costNum < 0 || marginNum >= 100) {
      return null;
    }

    const price = costNum / (1 - marginNum / 100);
    const profit = price - costNum;

    return {
      price,
      profit,
    };
  };

  const results = calculateMargins();
  const priceResults = calculatePriceFromMargin();

  const handleCopy = (value: string) => {
    navigator.clipboard.writeText(value);
    toast.success("Copied to clipboard!");
  };

  const faqs = [
    { question: "What is profit margin?", answer: "Profit margin is the percentage of revenue that remains as profit after accounting for costs. It's calculated as (Revenue - Cost) / Revenue × 100." },
    { question: "What's the difference between margin and markup?", answer: "Margin is profit as a percentage of selling price, while markup is profit as a percentage of cost. A 50% markup equals a 33.3% margin." },
    { question: "What is a good profit margin?", answer: "Good margins vary by industry. Retail typically sees 2-5%, software 20-40%, and luxury goods 50%+. Compare within your industry for benchmarks." },
    { question: "How do I increase profit margin?", answer: "Increase prices, reduce costs, improve efficiency, focus on high-margin products, or add value to justify premium pricing." },
  ];

  const howItWorks = [
    { step: 1, title: "Enter Cost & Revenue", description: "Input your product cost and selling price or total revenue." },
    { step: 2, title: "Calculate Margins", description: "Get instant gross profit, gross margin percentage, and markup." },
    { step: 3, title: "Plan Pricing", description: "Use the pricing calculator to find the right price for your desired margin." },
  ];

  return (
    <>
      <Helmet>
        <title>Profit Margin Calculator - Free Business Tool | Toolnix</title>
        <meta name="description" content="Calculate gross profit margin, net profit margin, and markup percentages. Free profit margin calculator for businesses." />
      </Helmet>
      <ToolLayout
        title="Profit Margin Calculator"
        description="Calculate gross profit, profit margin, and markup for your business"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["profit margin", "gross margin", "markup calculator", "business calculator", "profit percentage"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <Tabs defaultValue="calculate" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="calculate">Calculate Margin</TabsTrigger>
            <TabsTrigger value="pricing">Find Price</TabsTrigger>
          </TabsList>

          <TabsContent value="calculate" className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cost">Cost ($)</Label>
                <Input
                  id="cost"
                  type="number"
                  placeholder="Enter cost"
                  value={cost}
                  onChange={(e) => setCost(e.target.value)}
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="revenue">Selling Price / Revenue ($)</Label>
                <Input
                  id="revenue"
                  type="number"
                  placeholder="Enter revenue"
                  value={revenue}
                  onChange={(e) => setRevenue(e.target.value)}
                  min="0"
                  step="0.01"
                />
              </div>
            </div>

            {results && (
              <div className="grid sm:grid-cols-3 gap-4">
                <Card className="bg-secondary/50">
                  <CardContent className="pt-6 text-center">
                    <DollarSign className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <p className="text-sm text-muted-foreground mb-1">Gross Profit</p>
                    <p className="text-2xl font-bold text-foreground">${results.grossProfit.toFixed(2)}</p>
                    <Button variant="ghost" size="sm" onClick={() => handleCopy(results.grossProfit.toFixed(2))} className="mt-2">
                      Copy
                    </Button>
                  </CardContent>
                </Card>
                <Card className="bg-secondary/50">
                  <CardContent className="pt-6 text-center">
                    <TrendingUp className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <p className="text-sm text-muted-foreground mb-1">Profit Margin</p>
                    <p className="text-2xl font-bold text-foreground">{results.grossMargin.toFixed(2)}%</p>
                    <Button variant="ghost" size="sm" onClick={() => handleCopy(results.grossMargin.toFixed(2) + "%")} className="mt-2">
                      Copy
                    </Button>
                  </CardContent>
                </Card>
                <Card className="bg-secondary/50">
                  <CardContent className="pt-6 text-center">
                    <Calculator className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <p className="text-sm text-muted-foreground mb-1">Markup</p>
                    <p className="text-2xl font-bold text-foreground">{results.markup.toFixed(2)}%</p>
                    <Button variant="ghost" size="sm" onClick={() => handleCopy(results.markup.toFixed(2) + "%")} className="mt-2">
                      Copy
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="pricing" className="space-y-6">
            <p className="text-sm text-muted-foreground">
              Enter your cost and desired profit margin to find the selling price.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sellingPrice">Product Cost ($)</Label>
                <Input
                  id="sellingPrice"
                  type="number"
                  placeholder="Enter cost"
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(e.target.value)}
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="desiredMargin">Desired Margin (%)</Label>
                <Input
                  id="desiredMargin"
                  type="number"
                  placeholder="e.g., 30"
                  value={desiredMargin}
                  onChange={(e) => setDesiredMargin(e.target.value)}
                  min="0"
                  max="99.99"
                  step="0.1"
                />
              </div>
            </div>

            {priceResults && (
              <div className="grid sm:grid-cols-2 gap-4">
                <Card className="bg-secondary/50">
                  <CardContent className="pt-6 text-center">
                    <DollarSign className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <p className="text-sm text-muted-foreground mb-1">Required Selling Price</p>
                    <p className="text-2xl font-bold text-foreground">${priceResults.price.toFixed(2)}</p>
                  </CardContent>
                </Card>
                <Card className="bg-secondary/50">
                  <CardContent className="pt-6 text-center">
                    <TrendingUp className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <p className="text-sm text-muted-foreground mb-1">Profit Per Unit</p>
                    <p className="text-2xl font-bold text-foreground">${priceResults.profit.toFixed(2)}</p>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </ToolLayout>
    </>
  );
};

export default ProfitMarginCalc;
