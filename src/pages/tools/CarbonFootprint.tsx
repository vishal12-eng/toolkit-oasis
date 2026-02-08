import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Leaf } from "lucide-react";

const CarbonFootprint = () => {
  const [driving, setDriving] = useState("");
  const [flights, setFlights] = useState("");
  const [electricity, setElectricity] = useState("");
  const [result, setResult] = useState<{ total: number; car: number; flight: number; home: number; rating: string } | null>(null);

  const calculate = () => {
    const carMiles = parseFloat(driving) || 0;
    const flightHours = parseFloat(flights) || 0;
    const elecKwh = parseFloat(electricity) || 0;
    const car = carMiles * 12 * 0.411 / 1000;
    const flight = flightHours * 250 / 1000;
    const home = elecKwh * 12 * 0.42 / 1000;
    const total = car + flight + home;
    const rating = total < 6 ? "Below Average — Great!" : total < 16 ? "Average" : "Above Average — Consider Reducing";
    setResult({ total, car, flight, home, rating });
  };

  return (
    <ToolLayout title="Carbon Footprint Calculator" description="Estimate your annual carbon footprint from transportation and energy use" category="Math & Calculators" categoryPath="/category/math" keywords={["carbon footprint", "co2 calculator", "environmental impact", "sustainability"]} faqs={[
      { question: "What is a carbon footprint?", answer: "A carbon footprint is the total amount of greenhouse gas emissions (measured in tonnes of CO₂ equivalent) produced directly and indirectly by an individual, organization, or product. It includes emissions from transportation, energy use, food, and goods." },
      { question: "What is the average carbon footprint?", answer: "The global average is about 4 tonnes CO₂ per person per year. In the US, it's about 16 tonnes per person. The Paris Agreement target requires reducing this to about 2 tonnes per person by 2050." },
      { question: "How can I reduce my carbon footprint?", answer: "Key strategies include: driving less or switching to an EV, flying less, using renewable energy, eating less meat, reducing waste, improving home insulation, and buying local products." },
      { question: "Is this calculator accurate?", answer: "This provides a rough estimate based on major emission sources. For a comprehensive analysis, consider factors like diet, shopping habits, heating fuel, and public transport usage." },
      { question: "What are carbon offsets?", answer: "Carbon offsets are credits you can purchase that fund projects reducing CO₂ elsewhere (e.g., reforestation, renewable energy). While helpful, reducing emissions directly is always more effective." }
    ]} howItWorks={[
      { step: 1, title: "Enter Monthly Data", description: "Input your monthly car miles, flight hours, and home electricity consumption in kWh." },
      { step: 2, title: "Calculate Footprint", description: "Our tool uses standard emission factors to estimate your annual CO₂ output in tonnes." },
      { step: 3, title: "Compare & Improve", description: "See your total footprint, breakdown by category, and how it compares to global averages." }
    ]}>
      <div className="space-y-6">
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="space-y-2"><label className="text-sm font-medium">Car Miles / Month</label><Input type="number" value={driving} onChange={(e) => setDriving(e.target.value)} placeholder="e.g. 1000" /></div>
          <div className="space-y-2"><label className="text-sm font-medium">Flight Hours / Month</label><Input type="number" value={flights} onChange={(e) => setFlights(e.target.value)} placeholder="e.g. 2" /></div>
          <div className="space-y-2"><label className="text-sm font-medium">Electricity kWh / Month</label><Input type="number" value={electricity} onChange={(e) => setElectricity(e.target.value)} placeholder="e.g. 900" /></div>
        </div>
        <Button onClick={calculate} className="btn-primary w-full"><Leaf className="w-4 h-4 mr-2" />Calculate Footprint</Button>
        {result && (
          <div className="space-y-4">
            <div className="text-center p-6 rounded-xl bg-secondary/50 border border-border/50">
              <span className="text-sm text-muted-foreground block mb-1">Annual Carbon Footprint</span>
              <span className="text-4xl font-bold gradient-text">{result.total.toFixed(1)}</span>
              <span className="text-lg text-muted-foreground ml-2">tonnes CO₂</span>
              <p className="text-sm mt-2 text-muted-foreground">{result.rating}</p>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {[{ label: "Driving", val: result.car }, { label: "Flights", val: result.flight }, { label: "Electricity", val: result.home }].map(i => (
                <div key={i.label} className="p-4 rounded-xl bg-secondary/50 text-center">
                  <span className="text-xs text-muted-foreground block">{i.label}</span>
                  <span className="text-xl font-bold">{i.val.toFixed(1)} t</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default CarbonFootprint;
