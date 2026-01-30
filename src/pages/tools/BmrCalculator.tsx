import { useState } from "react";
import { Activity, Calculator, Info } from "lucide-react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const activityLevels = [
  { value: "sedentary", label: "Sedentary", description: "Little or no exercise", multiplier: 1.2 },
  { value: "light", label: "Lightly Active", description: "Light exercise 1-3 days/week", multiplier: 1.375 },
  { value: "moderate", label: "Moderately Active", description: "Moderate exercise 3-5 days/week", multiplier: 1.55 },
  { value: "active", label: "Very Active", description: "Hard exercise 6-7 days/week", multiplier: 1.725 },
  { value: "extra", label: "Extra Active", description: "Very hard exercise & physical job", multiplier: 1.9 },
];

const BmrCalculator = () => {
  const [gender, setGender] = useState<"male" | "female">("male");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [activityLevel, setActivityLevel] = useState("sedentary");
  const [results, setResults] = useState<{bmr: number; tdee: number} | null>(null);

  const calculate = () => {
    const ageNum = parseFloat(age);
    let weightKg = parseFloat(weight);
    let heightCm = parseFloat(height);

    if (isNaN(ageNum) || isNaN(weightKg) || isNaN(heightCm)) {
      return;
    }

    // Convert imperial to metric if needed
    if (unit === "imperial") {
      weightKg = weightKg * 0.453592; // lbs to kg
      heightCm = heightCm * 2.54; // inches to cm
    }

    // Mifflin-St Jeor Equation (most accurate)
    let bmr: number;
    if (gender === "male") {
      bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * ageNum) + 5;
    } else {
      bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * ageNum) - 161;
    }

    const activity = activityLevels.find(a => a.value === activityLevel);
    const tdee = bmr * (activity?.multiplier || 1.2);

    setResults({ bmr: Math.round(bmr), tdee: Math.round(tdee) });
  };

  const faqs = [
    { question: "What is BMR?", answer: "BMR (Basal Metabolic Rate) is the number of calories your body burns at complete rest to maintain vital functions like breathing, circulation, and cell production. It represents your minimum daily calorie needs." },
    { question: "What is TDEE?", answer: "TDEE (Total Daily Energy Expenditure) is your total daily calorie burn including all activities. It's calculated by multiplying your BMR by an activity factor based on your lifestyle." },
    { question: "Which formula do you use?", answer: "We use the Mifflin-St Jeor Equation, which is considered the most accurate for estimating BMR according to nutrition research studies." },
    { question: "How accurate is this calculator?", answer: "BMR calculations are estimates with about 10% margin of error. Factors like muscle mass, genetics, and hormones can affect your actual metabolic rate." },
  ];

  const howItWorks = [
    { step: 1, title: "Enter Your Stats", description: "Input your gender, age, weight, and height in metric or imperial units." },
    { step: 2, title: "Select Activity Level", description: "Choose your typical weekly activity level from sedentary to extra active." },
    { step: 3, title: "Get Your Results", description: "See your BMR and TDEE with calorie targets for weight goals." },
  ];

  return (
    <ToolLayout
      title="BMR Calculator"
      description="Calculate your Basal Metabolic Rate and Total Daily Energy Expenditure for fitness and nutrition planning"
      category="Math & Calculators"
      categoryPath="/category/math"
      keywords={["bmr calculator", "basal metabolic rate", "tdee calculator", "calorie calculator", "metabolism", "fitness"]}
      faqs={faqs}
      howItWorks={howItWorks}
    >
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="space-y-4">
            <div>
              <Label>Unit System</Label>
              <Select value={unit} onValueChange={(v) => setUnit(v as "metric" | "imperial")}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="metric">Metric (kg, cm)</SelectItem>
                  <SelectItem value="imperial">Imperial (lbs, in)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Gender</Label>
              <RadioGroup
                value={gender}
                onValueChange={(v) => setGender(v as "male" | "female")}
                className="flex gap-4 mt-1.5"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="male" id="male" />
                  <Label htmlFor="male" className="font-normal">Male</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="female" id="female" />
                  <Label htmlFor="female" className="font-normal">Female</Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label htmlFor="age">Age (years)</Label>
              <Input
                id="age"
                type="number"
                placeholder="25"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="mt-1.5"
              />
            </div>

            <div>
              <Label htmlFor="weight">Weight ({unit === "metric" ? "kg" : "lbs"})</Label>
              <Input
                id="weight"
                type="number"
                placeholder={unit === "metric" ? "70" : "154"}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="mt-1.5"
              />
            </div>

            <div>
              <Label htmlFor="height">Height ({unit === "metric" ? "cm" : "inches"})</Label>
              <Input
                id="height"
                type="number"
                placeholder={unit === "metric" ? "175" : "69"}
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="mt-1.5"
              />
            </div>

            <div>
              <Label>Activity Level</Label>
              <Select value={activityLevel} onValueChange={setActivityLevel}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {activityLevels.map((level) => (
                    <SelectItem key={level.value} value={level.value}>
                      {level.label} - {level.description}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button onClick={calculate} className="w-full gap-2">
              <Calculator className="w-4 h-4" />
              Calculate BMR & TDEE
            </Button>
          </div>

          {/* Results Section */}
          <div className="space-y-4">
            {results ? (
              <>
                <Card className="bg-primary/5 border-primary/20">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Activity className="w-5 h-5 text-primary" />
                      Basal Metabolic Rate (BMR)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold text-primary">
                      {results.bmr.toLocaleString()} <span className="text-lg font-normal">cal/day</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Calories burned at complete rest
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-secondary/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Total Daily Energy Expenditure (TDEE)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">
                      {results.tdee.toLocaleString()} <span className="text-lg font-normal">cal/day</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Total calories burned with activity
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-secondary/30">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Weight Goals</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Lose 0.5 kg/week:</span>
                      <span className="font-medium">{(results.tdee - 500).toLocaleString()} cal/day</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Maintain weight:</span>
                      <span className="font-medium">{results.tdee.toLocaleString()} cal/day</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Gain 0.5 kg/week:</span>
                      <span className="font-medium">{(results.tdee + 500).toLocaleString()} cal/day</span>
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="bg-secondary/30">
                <CardContent className="p-8 text-center">
                  <Info className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    Enter your details and click calculate to see your BMR and TDEE results.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

export default BmrCalculator;
