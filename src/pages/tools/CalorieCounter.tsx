import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Flame } from "lucide-react";

const CalorieCounter = () => {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [activity, setActivity] = useState("moderate");
  const [goal, setGoal] = useState("maintain");
  const [result, setResult] = useState<{ bmr: number; tdee: number; target: number } | null>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);

    if (isNaN(w) || isNaN(h) || isNaN(a)) return;

    // Mifflin-St Jeor Equation
    let bmr: number;
    if (gender === "male") {
      bmr = 10 * w + 6.25 * h - 5 * a + 5;
    } else {
      bmr = 10 * w + 6.25 * h - 5 * a - 161;
    }

    // Activity multipliers
    const activityMultipliers: Record<string, number> = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      veryActive: 1.9
    };

    const tdee = bmr * activityMultipliers[activity];

    // Goal adjustments
    let target = tdee;
    if (goal === "lose") target = tdee - 500;
    if (goal === "loseFast") target = tdee - 750;
    if (goal === "gain") target = tdee + 500;

    setResult({
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      target: Math.round(target)
    });
  };

  return (
    <ToolLayout
      title="Calorie Calculator"
      description="Calculate your daily calorie needs based on your goals"
      category="Math & Calculators"
      categoryPath="/category/math"
      keywords={["calorie calculator", "tdee calculator", "bmr calculator", "weight loss calories"]}
      faqs={[
        { question: "What is BMR?", answer: "Basal Metabolic Rate - calories your body burns at rest." },
        { question: "What is TDEE?", answer: "Total Daily Energy Expenditure - total calories burned including activity." }
      ]}
      howItWorks={[
        { step: 1, title: "Enter Details", description: "Input your age, weight, height" },
        { step: 2, title: "Set Activity", description: "Select your activity level" },
        { step: 3, title: "Choose Goal", description: "Get calorie targets" }
      ]}
    >
      <div className="space-y-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div>
            <Label>Age</Label>
            <Input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="25"
              className="mt-2"
            />
          </div>
          <div>
            <Label>Gender</Label>
            <Select value={gender} onValueChange={setGender}>
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Weight (kg)</Label>
            <Input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="70"
              className="mt-2"
            />
          </div>
          <div>
            <Label>Height (cm)</Label>
            <Input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="175"
              className="mt-2"
            />
          </div>
          <div>
            <Label>Activity Level</Label>
            <Select value={activity} onValueChange={setActivity}>
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sedentary">Sedentary</SelectItem>
                <SelectItem value="light">Light Exercise</SelectItem>
                <SelectItem value="moderate">Moderate Exercise</SelectItem>
                <SelectItem value="active">Very Active</SelectItem>
                <SelectItem value="veryActive">Athlete</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Goal</Label>
            <Select value={goal} onValueChange={setGoal}>
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="loseFast">Lose Fast (-750)</SelectItem>
                <SelectItem value="lose">Lose Weight (-500)</SelectItem>
                <SelectItem value="maintain">Maintain</SelectItem>
                <SelectItem value="gain">Gain Weight (+500)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button onClick={calculate} className="w-full">
          <Flame className="w-4 h-4 mr-2" />
          Calculate Calories
        </Button>

        {result && (
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="p-6 bg-secondary/50 rounded-lg text-center">
              <p className="text-sm text-muted-foreground mb-1">BMR</p>
              <p className="text-3xl font-bold">{result.bmr}</p>
              <p className="text-xs text-muted-foreground">cal/day</p>
            </div>
            <div className="p-6 bg-secondary/50 rounded-lg text-center">
              <p className="text-sm text-muted-foreground mb-1">TDEE</p>
              <p className="text-3xl font-bold">{result.tdee}</p>
              <p className="text-xs text-muted-foreground">cal/day</p>
            </div>
            <div className="p-6 bg-primary/10 rounded-lg text-center">
              <Flame className="w-6 h-6 mx-auto mb-1 text-primary" />
              <p className="text-sm text-muted-foreground mb-1">Target</p>
              <p className="text-3xl font-bold text-primary">{result.target}</p>
              <p className="text-xs text-muted-foreground">cal/day</p>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default CalorieCounter;
