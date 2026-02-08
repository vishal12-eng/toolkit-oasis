import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Flame } from "lucide-react";

const MacroCalculator = () => {
  const [calories, setCalories] = useState("2000");
  const [goal, setGoal] = useState<"maintain"|"lose"|"gain">("maintain");
  const [result, setResult] = useState<{ protein: number; carbs: number; fat: number; proteinCal: number; carbsCal: number; fatCal: number } | null>(null);

  const calculate = () => {
    let cal = parseFloat(calories); if (isNaN(cal)) return;
    if (goal === "lose") cal *= 0.8; else if (goal === "gain") cal *= 1.15;
    const ratios = goal === "lose" ? { p: 0.40, c: 0.30, f: 0.30 } : goal === "gain" ? { p: 0.30, c: 0.45, f: 0.25 } : { p: 0.30, c: 0.40, f: 0.30 };
    setResult({ protein: (cal * ratios.p) / 4, carbs: (cal * ratios.c) / 4, fat: (cal * ratios.f) / 9, proteinCal: cal * ratios.p, carbsCal: cal * ratios.c, fatCal: cal * ratios.f });
  };

  return (
    <ToolLayout title="Macro Calculator" description="Calculate protein, carb, and fat targets based on your calories and fitness goals" category="Math & Calculators" categoryPath="/category/math" keywords={["macro calculator", "protein calculator", "macronutrients", "diet planning"]} faqs={[
      { question: "What are macronutrients?", answer: "Macronutrients (macros) are the three main nutrients your body needs in large amounts: protein (4 cal/g), carbohydrates (4 cal/g), and fat (9 cal/g). They provide the energy and building blocks your body needs." },
      { question: "How are macro ratios determined?", answer: "Ratios depend on your goal. For fat loss: higher protein (40%) to preserve muscle. For muscle gain: higher carbs (45%) for energy. For maintenance: balanced distribution (30/40/30)." },
      { question: "How much protein do I need?", answer: "General guidelines suggest 0.8-1g per pound of body weight for active individuals. The calculator adjusts protein based on your goal, with higher protein for fat loss to preserve lean mass." },
      { question: "Should I track macros every day?", answer: "Consistency matters more than perfection. Aim to hit your targets most days, allowing ±10% flexibility. Many people track strictly for a few weeks to learn portion sizes, then estimate." },
      { question: "What if I don't know my calorie needs?", answer: "Use our BMR Calculator or Calorie Calculator to estimate your daily caloric needs (TDEE), then enter that number here to get your macro breakdown." }
    ]} howItWorks={[
      { step: 1, title: "Enter Daily Calories", description: "Input your target daily calorie intake. Use our Calorie Calculator if you're unsure of your needs." },
      { step: 2, title: "Select Your Goal", description: "Choose whether you want to maintain weight, lose fat, or gain muscle. This adjusts the macro ratios." },
      { step: 3, title: "Get Macro Targets", description: "See your daily protein, carb, and fat targets in grams and calories for easy meal planning." }
    ]}>
      <div className="space-y-6">
        <div className="space-y-2"><label className="text-sm font-medium">Daily Calories</label><Input type="number" value={calories} onChange={(e) => setCalories(e.target.value)} placeholder="e.g. 2000" /></div>
        <div className="flex gap-3">
          {(["maintain","lose","gain"] as const).map(g => <Button key={g} variant={goal === g ? "default" : "outline"} onClick={() => setGoal(g)} className={goal === g ? "btn-primary" : ""}>{g === "maintain" ? "Maintain" : g === "lose" ? "Lose Fat" : "Gain Muscle"}</Button>)}
        </div>
        <Button onClick={calculate} className="btn-primary w-full"><Flame className="w-4 h-4 mr-2" />Calculate Macros</Button>
        {result && (
          <div className="grid sm:grid-cols-3 gap-4">
            {[{ l: "Protein", g: result.protein, c: result.proteinCal, color: "text-blue-400" }, { l: "Carbs", g: result.carbs, c: result.carbsCal, color: "text-amber-400" }, { l: "Fat", g: result.fat, c: result.fatCal, color: "text-rose-400" }].map(m => (
              <div key={m.l} className="p-6 rounded-xl bg-secondary/50 border border-border/50 text-center">
                <span className="text-sm text-muted-foreground block mb-1">{m.l}</span>
                <span className={`text-3xl font-bold block ${m.color}`}>{Math.round(m.g)}g</span>
                <span className="text-xs text-muted-foreground">{Math.round(m.c)} cal</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default MacroCalculator;
