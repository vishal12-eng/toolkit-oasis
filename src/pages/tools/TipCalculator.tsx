import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

const TipCalculator = () => {
  const [bill, setBill] = useState("");
  const [tipPercent, setTipPercent] = useState([18]);
  const [people, setPeople] = useState("1");

  const result = useMemo(() => {
    const billAmount = parseFloat(bill) || 0;
    const numPeople = parseInt(people) || 1;
    const tip = tipPercent[0];

    const tipAmount = billAmount * (tip / 100);
    const total = billAmount + tipAmount;
    const perPerson = total / numPeople;
    const tipPerPerson = tipAmount / numPeople;

    return { tipAmount, total, perPerson, tipPerPerson };
  }, [bill, tipPercent, people]);

  const quickTips = [10, 15, 18, 20, 25];

  return (
    <>
      <Helmet>
        <title>Tip Calculator - Calculate Tips & Split Bills | ToolBox Pro</title>
        <meta name="description" content="Calculate tips and split bills easily. Adjust tip percentage and number of people." />
      </Helmet>
      <ToolLayout
        title="Tip Calculator"
        description="Calculate tips and split bills"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["tip", "bill", "split", "restaurant"]}
      >
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="bill" className="mb-2 block">Bill Amount ($)</Label>
              <Input
                id="bill"
                type="number"
                value={bill}
                onChange={(e) => setBill(e.target.value)}
                placeholder="0.00"
                className="text-lg"
              />
            </div>
            <div>
              <Label htmlFor="people" className="mb-2 block">Number of People</Label>
              <Input
                id="people"
                type="number"
                value={people}
                onChange={(e) => setPeople(e.target.value)}
                min="1"
                className="text-lg"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <Label>Tip Percentage</Label>
              <span className="text-2xl font-bold text-primary">{tipPercent[0]}%</span>
            </div>
            <Slider
              value={tipPercent}
              onValueChange={setTipPercent}
              min={0}
              max={50}
              step={1}
              className="mb-4"
            />
            <div className="flex gap-2 flex-wrap">
              {quickTips.map(tip => (
                <button
                  key={tip}
                  onClick={() => setTipPercent([tip])}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    tipPercent[0] === tip 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-secondary hover:bg-secondary/80'
                  }`}
                >
                  {tip}%
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-secondary rounded-lg text-center">
              <p className="text-sm text-muted-foreground mb-1">Tip Amount</p>
              <p className="text-2xl font-bold">${result.tipAmount.toFixed(2)}</p>
            </div>
            <div className="p-4 bg-secondary rounded-lg text-center">
              <p className="text-sm text-muted-foreground mb-1">Total</p>
              <p className="text-2xl font-bold">${result.total.toFixed(2)}</p>
            </div>
            <div className="p-4 bg-primary/20 rounded-lg text-center">
              <p className="text-sm text-muted-foreground mb-1">Per Person</p>
              <p className="text-2xl font-bold text-primary">${result.perPerson.toFixed(2)}</p>
            </div>
            <div className="p-4 bg-secondary rounded-lg text-center">
              <p className="text-sm text-muted-foreground mb-1">Tip Per Person</p>
              <p className="text-2xl font-bold">${result.tipPerPerson.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default TipCalculator;
