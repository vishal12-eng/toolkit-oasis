import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Zap } from "lucide-react";

const ElectricityCalculator = () => {
  const [watts, setWatts] = useState("");
  const [hours, setHours] = useState("");
  const [rate, setRate] = useState("0.12");
  const [result, setResult] = useState<{ daily: number; monthly: number; yearly: number; dailyCost: number; monthlyCost: number; yearlyCost: number } | null>(null);

  const calculate = () => {
    const w = parseFloat(watts); const h = parseFloat(hours); const r = parseFloat(rate);
    if (isNaN(w) || isNaN(h) || isNaN(r)) return;
    const dailyKwh = (w * h) / 1000;
    setResult({ daily: dailyKwh, monthly: dailyKwh * 30, yearly: dailyKwh * 365, dailyCost: dailyKwh * r, monthlyCost: dailyKwh * 30 * r, yearlyCost: dailyKwh * 365 * r });
  };

  return (
    <ToolLayout title="Electricity Cost Calculator" description="Calculate electricity consumption and costs for any appliance" category="Math & Calculators" categoryPath="/category/math" keywords={["electricity calculator", "power consumption", "energy cost", "kwh calculator"]} faqs={[
      { question: "How do I find the wattage of my appliance?", answer: "Check the label on the appliance, the user manual, or the manufacturer's website. It's usually listed as 'W' or 'Watts'. Common examples: LED bulb 10W, laptop 65W, air conditioner 1500W, microwave 1000W." },
      { question: "What is a kilowatt-hour (kWh)?", answer: "A kilowatt-hour is a unit of energy equal to using 1,000 watts for one hour. It's the standard unit used by electricity companies to bill customers." },
      { question: "How can I reduce my electricity bill?", answer: "Use energy-efficient appliances (look for Energy Star ratings), turn off devices when not in use, use LED bulbs, optimize heating/cooling settings, and consider solar panels for long-term savings." },
      { question: "What's the average electricity rate?", answer: "In the US, the average residential electricity rate is about $0.12-0.16 per kWh, but it varies significantly by state and country. Check your electricity bill for your exact rate." },
      { question: "Does standby mode still consume electricity?", answer: "Yes, many devices consume 'phantom power' or 'vampire power' even in standby mode. This can account for 5-10% of household electricity use. Use power strips to completely disconnect devices." }
    ]} howItWorks={[
      { step: 1, title: "Enter Wattage", description: "Input the power consumption of your appliance in watts. Check the device label or manual for this information." },
      { step: 2, title: "Set Usage Hours", description: "Enter how many hours per day you typically use the appliance. Set your electricity rate per kWh from your bill." },
      { step: 3, title: "View Cost Breakdown", description: "See daily, monthly, and yearly energy consumption in kWh along with estimated costs at your electricity rate." }
    ]}>
      <div className="space-y-6">
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="space-y-2"><label className="text-sm font-medium">Wattage (W)</label><Input type="number" value={watts} onChange={(e) => setWatts(e.target.value)} placeholder="e.g. 100" /></div>
          <div className="space-y-2"><label className="text-sm font-medium">Hours / Day</label><Input type="number" value={hours} onChange={(e) => setHours(e.target.value)} placeholder="e.g. 8" /></div>
          <div className="space-y-2"><label className="text-sm font-medium">Rate ($/kWh)</label><Input type="number" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="0.12" step="0.01" /></div>
        </div>
        <Button onClick={calculate} className="btn-primary w-full"><Zap className="w-4 h-4 mr-2" />Calculate Cost</Button>
        {result && (
          <div className="grid sm:grid-cols-3 gap-4">
            {[{ label: "Daily", kwh: result.daily, cost: result.dailyCost }, { label: "Monthly", kwh: result.monthly, cost: result.monthlyCost }, { label: "Yearly", kwh: result.yearly, cost: result.yearlyCost }].map(p => (
              <div key={p.label} className="p-5 rounded-xl bg-secondary/50 border border-border/50 text-center">
                <span className="text-sm text-muted-foreground block mb-2">{p.label}</span>
                <span className="text-2xl font-bold gradient-text block">{p.kwh.toFixed(2)} kWh</span>
                <span className="text-lg font-semibold text-green-400 block mt-1">${p.cost.toFixed(2)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default ElectricityCalculator;
