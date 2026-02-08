import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DollarSign } from "lucide-react";

const MarkupCalculator = () => {
  const [cost, setCost] = useState("");
  const [sellPrice, setSellPrice] = useState("");
  const [result, setResult] = useState<{ markup: number; margin: number; profit: number } | null>(null);

  const calculate = () => {
    const c = parseFloat(cost); const s = parseFloat(sellPrice);
    if (isNaN(c) || isNaN(s) || c <= 0) return;
    const profit = s - c;
    setResult({ markup: (profit / c) * 100, margin: (profit / s) * 100, profit });
  };

  return (
    <ToolLayout title="Markup Calculator" description="Calculate markup percentage, profit margin, and gross profit from cost and selling price" category="Math & Calculators" categoryPath="/category/math" keywords={["markup calculator", "profit margin", "pricing", "business math"]} faqs={[
      { question: "What is the difference between markup and margin?", answer: "Markup is the percentage increase over cost price (Profit ÷ Cost × 100), while margin is the percentage of selling price that is profit (Profit ÷ Selling Price × 100). A 100% markup equals a 50% margin." },
      { question: "How do I calculate selling price from markup?", answer: "Multiply your cost by (1 + markup percentage/100). For example, a product costing $50 with a 40% markup: $50 × 1.40 = $70 selling price." },
      { question: "What's a good markup percentage?", answer: "It varies by industry. Retail typically uses 50-100% markup, restaurants 200-300%, and jewelry 100-300%. Software and digital products can have much higher markups due to low marginal costs." },
      { question: "Why is margin always less than markup?", answer: "Because margin uses the larger selling price as its base, while markup uses the smaller cost price. They're different perspectives on the same profit: markup looks at cost, margin looks at revenue." },
      { question: "How does this help my business?", answer: "Understanding markup vs margin helps you set prices that cover costs and generate desired profits. Many businesses confuse the two, leading to underpricing and reduced profitability." }
    ]} howItWorks={[
      { step: 1, title: "Enter Cost Price", description: "Input the cost of your product or service — what you pay to produce or acquire it." },
      { step: 2, title: "Enter Selling Price", description: "Input the price you charge customers for the product or service." },
      { step: 3, title: "View Results", description: "See the markup percentage, profit margin, and gross profit calculated instantly." }
    ]}>
      <div className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2"><label className="text-sm font-medium">Cost Price ($)</label><Input type="number" value={cost} onChange={(e) => setCost(e.target.value)} placeholder="e.g. 50" /></div>
          <div className="space-y-2"><label className="text-sm font-medium">Selling Price ($)</label><Input type="number" value={sellPrice} onChange={(e) => setSellPrice(e.target.value)} placeholder="e.g. 75" /></div>
        </div>
        <Button onClick={calculate} className="btn-primary w-full"><DollarSign className="w-4 h-4 mr-2" />Calculate</Button>
        {result && (
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-secondary/50 border border-border/50 text-center"><span className="text-xs text-muted-foreground block mb-1">Markup</span><span className="text-3xl font-bold gradient-text">{result.markup.toFixed(1)}%</span></div>
            <div className="p-5 rounded-xl bg-secondary/50 border border-border/50 text-center"><span className="text-xs text-muted-foreground block mb-1">Margin</span><span className="text-3xl font-bold text-green-400">{result.margin.toFixed(1)}%</span></div>
            <div className="p-5 rounded-xl bg-secondary/50 border border-border/50 text-center"><span className="text-xs text-muted-foreground block mb-1">Profit</span><span className="text-3xl font-bold text-foreground">${result.profit.toFixed(2)}</span></div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default MarkupCalculator;
