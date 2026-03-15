import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Users, Receipt, Percent, Copy, Check } from "lucide-react";
import { toast } from "sonner";

const BillSplitter = () => {
  const [billAmount, setBillAmount] = useState("100");
  const [tipPercent, setTipPercent] = useState([18]);
  const [numberOfPeople, setNumberOfPeople] = useState("4");
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    const bill = parseFloat(billAmount);
    const people = parseInt(numberOfPeople);
    const tip = tipPercent[0];

    if (isNaN(bill) || isNaN(people) || people <= 0 || bill < 0) return null;

    const tipAmount = bill * (tip / 100);
    const totalWithTip = bill + tipAmount;
    const perPerson = totalWithTip / people;
    const tipPerPerson = tipAmount / people;

    return {
      tipAmount: tipAmount.toFixed(2),
      totalWithTip: totalWithTip.toFixed(2),
      perPerson: perPerson.toFixed(2),
      tipPerPerson: tipPerPerson.toFixed(2),
      billPerPerson: (bill / people).toFixed(2)
    };
  };

  const result = calculate();

  const copyToClipboard = () => {
    if (!result) return;
    const text = `Bill Split Summary
━━━━━━━━━━━━━━━━━━━━
Bill: $${billAmount}
Tip (${tipPercent[0]}%): $${result.tipAmount}
Total: $${result.totalWithTip}
━━━━━━━━━━━━━━━━━━━━
Split ${numberOfPeople} ways:
Each person pays: $${result.perPerson}
(Bill: $${result.billPerPerson} + Tip: $${result.tipPerPerson})`;
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Summary copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const quickTipButtons = [10, 15, 18, 20, 25];

  return (
    <>
      <Helmet>
        <title>Bill Splitter Calculator - Split Bills Fairly | Toolnix</title>
        <meta name="description" content="Split restaurant bills and tips fairly among friends. Calculate per-person costs with custom tip percentages. Free bill splitter tool." />
        <link rel="canonical" href="https://toolnix.scalestacktechnologies.online/tools/bill-splitter" />
      </Helmet>
      <ToolLayout
        title="Bill Splitter"
        description="Split bills and tips fairly among friends - perfect for restaurants, group outings, and shared expenses"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["bill splitter", "tip calculator", "split bill", "restaurant calculator"]}
      >
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Bill Amount */}
            <div>
              <Label htmlFor="bill" className="mb-2 block flex items-center gap-2">
                <Receipt className="w-4 h-4" /> Bill Amount ($)
              </Label>
              <Input
                id="bill"
                type="number"
                value={billAmount}
                onChange={(e) => setBillAmount(e.target.value)}
                placeholder="100.00"
                className="text-lg"
              />
            </div>

            {/* Number of People */}
            <div>
              <Label htmlFor="people" className="mb-2 block flex items-center gap-2">
                <Users className="w-4 h-4" /> Number of People
              </Label>
              <Input
                id="people"
                type="number"
                min="1"
                value={numberOfPeople}
                onChange={(e) => setNumberOfPeople(e.target.value)}
                placeholder="4"
                className="text-lg"
              />
            </div>

            {/* Tip Percentage */}
            <div>
              <Label className="mb-2 block flex items-center gap-2">
                <Percent className="w-4 h-4" /> Tip: {tipPercent[0]}%
              </Label>
              <Slider
                value={tipPercent}
                onValueChange={setTipPercent}
                min={0}
                max={30}
                step={1}
                className="mt-3"
              />
              <div className="flex gap-2 mt-3">
                {quickTipButtons.map((tip) => (
                  <Button
                    key={tip}
                    variant={tipPercent[0] === tip ? "default" : "outline"}
                    size="sm"
                    onClick={() => setTipPercent([tip])}
                    className="flex-1"
                  >
                    {tip}%
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          {result && (
            <div className="space-y-4">
              {/* Main Result */}
              <Card className="border-primary/30 bg-primary/5">
                <CardContent className="p-8 text-center">
                  <div className="text-sm text-muted-foreground mb-2">Each Person Pays</div>
                  <div className="text-5xl font-bold text-primary mb-4">${result.perPerson}</div>
                  <div className="text-sm text-muted-foreground">
                    (Bill: ${result.billPerPerson} + Tip: ${result.tipPerPerson})
                  </div>
                </CardContent>
              </Card>

              {/* Breakdown */}
              <div className="grid md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-2xl font-bold text-foreground">${billAmount}</div>
                    <div className="text-sm text-muted-foreground">Subtotal</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-2xl font-bold text-green-500">+${result.tipAmount}</div>
                    <div className="text-sm text-muted-foreground">Tip ({tipPercent[0]}%)</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-2xl font-bold text-primary">${result.totalWithTip}</div>
                    <div className="text-sm text-muted-foreground">Total</div>
                  </CardContent>
                </Card>
              </div>

              {/* Copy Summary */}
              <Button onClick={copyToClipboard} variant="outline" className="w-full">
                {copied ? (
                  <><Check className="w-4 h-4 mr-2" /> Copied!</>
                ) : (
                  <><Copy className="w-4 h-4 mr-2" /> Copy Summary to Share</>
                )}
              </Button>
            </div>
          )}

          {/* Tipping Guide */}
          <Card className="bg-muted/30">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3">💡 Tipping Guide</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div>
                  <strong className="text-foreground">Restaurant Tipping (US):</strong>
                  <ul className="mt-2 space-y-1">
                    <li>• 15% - Adequate service</li>
                    <li>• 18% - Good service</li>
                    <li>• 20% - Great service</li>
                    <li>• 25%+ - Exceptional service</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-foreground">Tips for Splitting:</strong>
                  <ul className="mt-2 space-y-1">
                    <li>• Tip on pre-tax amount</li>
                    <li>• Round up for easy math</li>
                    <li>• Check if gratuity is included</li>
                    <li>• Use apps like Venmo to settle</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default BillSplitter;
