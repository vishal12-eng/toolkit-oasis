import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Scale } from "lucide-react";

const BodyFatCalculator = () => {
  const [gender, setGender] = useState<"male"|"female">("male");
  const [waist, setWaist] = useState(""); const [neck, setNeck] = useState(""); const [height, setHeight] = useState(""); const [hip, setHip] = useState("");
  const [result, setResult] = useState<{ bf: number; category: string; leanMass: number; fatMass: number } | null>(null);
  const [weight, setWeight] = useState("");

  const calc = () => {
    const w = parseFloat(waist); const n = parseFloat(neck); const h = parseFloat(height); const wt = parseFloat(weight);
    if (isNaN(w) || isNaN(n) || isNaN(h) || isNaN(wt)) return;
    let bf: number;
    if (gender === "male") { bf = 86.010 * Math.log10(w - n) - 70.041 * Math.log10(h) + 36.76; }
    else { const hp = parseFloat(hip); if (isNaN(hp)) return; bf = 163.205 * Math.log10(w + hp - n) - 97.684 * Math.log10(h) - 78.387; }
    bf = Math.max(0, Math.min(bf, 60));
    const fatMass = wt * bf / 100; const leanMass = wt - fatMass;
    const category = gender === "male" ? (bf < 6 ? "Essential Fat" : bf < 14 ? "Athletic" : bf < 18 ? "Fit" : bf < 25 ? "Average" : "Obese") : (bf < 14 ? "Essential Fat" : bf < 21 ? "Athletic" : bf < 25 ? "Fit" : bf < 32 ? "Average" : "Obese");
    setResult({ bf, category, leanMass, fatMass });
  };

  return (
    <ToolLayout title="Body Fat Calculator" description="Estimate body fat percentage using the US Navy method with waist, neck, and height measurements" category="Math & Calculators" categoryPath="/category/math" keywords={["body fat calculator", "body fat percentage", "navy method", "fitness calculator"]} faqs={[
      { question: "How accurate is the US Navy body fat method?", answer: "The US Navy method is accurate to within 1-3% for most people when measurements are taken correctly. It's one of the most practical and reliable field methods for estimating body fat percentage." },
      { question: "How do I measure correctly?", answer: "Measure waist at the navel level, neck at the narrowest point below the Adam's apple, and height without shoes. For women, also measure hips at the widest point. Use a cloth measuring tape." },
      { question: "What is a healthy body fat percentage?", answer: "For men: Athletic 6-13%, Fit 14-17%, Average 18-24%. For women: Athletic 14-20%, Fit 21-24%, Average 25-31%. Essential fat minimums are 2-5% for men and 10-13% for women." },
      { question: "Why do women have higher body fat?", answer: "Women naturally carry more essential body fat for reproductive functions and hormonal regulation. This is normal and healthy, which is why separate categories exist for men and women." },
      { question: "Should I use centimeters or inches?", answer: "This calculator uses centimeters. If you have measurements in inches, multiply by 2.54 to convert. For example, a 34-inch waist = 86.36 cm." }
    ]} howItWorks={[
      { step: 1, title: "Select Gender", description: "Choose your gender as the calculation formula differs for men and women. Women require an additional hip measurement." },
      { step: 2, title: "Enter Measurements", description: "Measure your waist, neck, height, and weight in centimeters and kilograms. Women also enter hip circumference." },
      { step: 3, title: "View Results", description: "See your estimated body fat percentage, fitness category, lean mass, and fat mass breakdown." }
    ]}>
      <div className="space-y-6">
        <div className="flex gap-3">
          {(["male","female"] as const).map(g => <Button key={g} variant={gender === g ? "default" : "outline"} onClick={() => setGender(g)} className={gender === g ? "btn-primary" : ""}>{g.charAt(0).toUpperCase() + g.slice(1)}</Button>)}
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2"><label className="text-sm font-medium">Waist (cm)</label><Input type="number" value={waist} onChange={(e) => setWaist(e.target.value)} placeholder="e.g. 85" /></div>
          <div className="space-y-2"><label className="text-sm font-medium">Neck (cm)</label><Input type="number" value={neck} onChange={(e) => setNeck(e.target.value)} placeholder="e.g. 38" /></div>
          <div className="space-y-2"><label className="text-sm font-medium">Height (cm)</label><Input type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="e.g. 178" /></div>
          <div className="space-y-2"><label className="text-sm font-medium">Weight (kg)</label><Input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="e.g. 80" /></div>
          {gender === "female" && <div className="space-y-2"><label className="text-sm font-medium">Hip (cm)</label><Input type="number" value={hip} onChange={(e) => setHip(e.target.value)} placeholder="e.g. 100" /></div>}
        </div>
        <Button onClick={calc} className="btn-primary w-full"><Scale className="w-4 h-4 mr-2" />Calculate</Button>
        {result && (
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-xl bg-secondary/50 border border-border/50 text-center col-span-2"><span className="text-sm text-muted-foreground block mb-1">Body Fat</span><span className="text-5xl font-bold gradient-text">{result.bf.toFixed(1)}%</span><span className="block text-sm text-muted-foreground mt-1">{result.category}</span></div>
            <div className="p-4 rounded-xl bg-secondary/50 text-center"><span className="text-xs text-muted-foreground block">Lean Mass</span><span className="text-xl font-bold">{result.leanMass.toFixed(1)} kg</span></div>
            <div className="p-4 rounded-xl bg-secondary/50 text-center"><span className="text-xs text-muted-foreground block">Fat Mass</span><span className="text-xl font-bold">{result.fatMass.toFixed(1)} kg</span></div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default BodyFatCalculator;
