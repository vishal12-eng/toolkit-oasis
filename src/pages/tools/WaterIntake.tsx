import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Droplets } from "lucide-react";

const WaterIntake = () => {
  const [weight, setWeight] = useState("");
  const [unit, setUnit] = useState<"kg" | "lbs">("kg");
  const [activity, setActivity] = useState("moderate");
  const [climate, setClimate] = useState("temperate");
  const [result, setResult] = useState<{ liters: number; glasses: number; oz: number } | null>(null);

  const calculate = () => {
    let weightKg = parseFloat(weight);
    if (unit === "lbs") weightKg = weightKg * 0.453592;

    if (isNaN(weightKg) || weightKg <= 0) return;

    // Base: 35ml per kg
    let mlPerKg = 35;

    // Activity adjustments
    if (activity === "low") mlPerKg = 30;
    if (activity === "high") mlPerKg = 40;
    if (activity === "intense") mlPerKg = 45;

    // Climate adjustments
    if (climate === "hot") mlPerKg += 5;
    if (climate === "cold") mlPerKg -= 3;

    const totalMl = weightKg * mlPerKg;
    const liters = totalMl / 1000;
    const glasses = Math.round(totalMl / 250); // 250ml per glass
    const oz = Math.round(totalMl / 29.5735);

    setResult({ liters: Math.round(liters * 10) / 10, glasses, oz });
  };

  return (
    <ToolLayout
      title="Water Intake Calculator"
      description="Calculate your daily water intake recommendation based on weight and activity"
      category="Math & Calculators"
      categoryPath="/category/math"
      keywords={["water intake", "hydration calculator", "daily water", "water needs"]}
      faqs={[
        { question: "How much water should I drink?", answer: "Generally 2-3 liters for adults, but it varies by weight, activity, and climate." },
        { question: "Does this include water from food?", answer: "This is total fluid intake. About 20% typically comes from food." }
      ]}
      howItWorks={[
        { step: 1, title: "Enter Weight", description: "Input your body weight" },
        { step: 2, title: "Set Factors", description: "Adjust for activity and climate" },
        { step: 3, title: "Get Recommendation", description: "View your daily water needs" }
      ]}
    >
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <Label>Body Weight</Label>
            <div className="flex gap-2 mt-2">
              <Input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="70"
              />
              <Select value={unit} onValueChange={(v: "kg" | "lbs") => setUnit(v)}>
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kg">kg</SelectItem>
                  <SelectItem value="lbs">lbs</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label>Activity Level</Label>
            <Select value={activity} onValueChange={setActivity}>
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Sedentary</SelectItem>
                <SelectItem value="moderate">Moderate</SelectItem>
                <SelectItem value="high">Active</SelectItem>
                <SelectItem value="intense">Athlete</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Climate</Label>
            <Select value={climate} onValueChange={setClimate}>
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cold">Cold</SelectItem>
                <SelectItem value="temperate">Temperate</SelectItem>
                <SelectItem value="hot">Hot/Humid</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button onClick={calculate} className="w-full">
          <Droplets className="w-4 h-4 mr-2" />
          Calculate Water Intake
        </Button>

        {result && (
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="p-6 bg-primary/10 rounded-lg text-center">
              <Droplets className="w-8 h-8 mx-auto mb-2 text-primary" />
              <p className="text-4xl font-bold">{result.liters}L</p>
              <p className="text-sm text-muted-foreground">Liters per day</p>
            </div>
            <div className="p-6 bg-secondary/50 rounded-lg text-center">
              <p className="text-4xl font-bold">{result.glasses}</p>
              <p className="text-sm text-muted-foreground">Glasses (250ml)</p>
            </div>
            <div className="p-6 bg-secondary/50 rounded-lg text-center">
              <p className="text-4xl font-bold">{result.oz} oz</p>
              <p className="text-sm text-muted-foreground">Fluid Ounces</p>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default WaterIntake;
