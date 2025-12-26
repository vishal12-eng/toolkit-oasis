import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const BmiCalculator = () => {
  const [useImperial, setUseImperial] = useState(false);
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [heightInches, setHeightInches] = useState("");

  const result = useMemo(() => {
    const w = parseFloat(weight);
    let h = parseFloat(height);
    
    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) return null;

    if (useImperial) {
      const inches = parseFloat(heightInches) || 0;
      h = (h * 12 + inches) * 0.0254; // convert to meters
      const weightKg = w * 0.453592; // convert to kg
      const bmi = weightKg / (h * h);
      return { bmi, weightKg };
    } else {
      h = h / 100; // cm to meters
      const bmi = w / (h * h);
      return { bmi, weightKg: w };
    }
  }, [weight, height, heightInches, useImperial]);

  const getCategory = (bmi: number) => {
    if (bmi < 18.5) return { label: "Underweight", color: "text-blue-400" };
    if (bmi < 25) return { label: "Normal weight", color: "text-green-400" };
    if (bmi < 30) return { label: "Overweight", color: "text-yellow-400" };
    return { label: "Obese", color: "text-red-400" };
  };

  return (
    <>
      <Helmet>
        <title>BMI Calculator - Calculate Body Mass Index | ToolBox Pro</title>
        <meta name="description" content="Calculate your Body Mass Index (BMI) instantly. Supports both metric and imperial units." />
      </Helmet>
      <ToolLayout
        title="BMI Calculator"
        description="Calculate Body Mass Index"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["bmi", "body", "mass", "health"]}
      >
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Switch checked={useImperial} onCheckedChange={setUseImperial} id="units" />
            <Label htmlFor="units">{useImperial ? "Imperial (lb/ft)" : "Metric (kg/cm)"}</Label>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="weight" className="mb-2 block">
                Weight ({useImperial ? "pounds" : "kg"})
              </Label>
              <Input
                id="weight"
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder={useImperial ? "150" : "70"}
              />
            </div>
            <div>
              <Label className="mb-2 block">
                Height ({useImperial ? "feet & inches" : "cm"})
              </Label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder={useImperial ? "5" : "175"}
                />
                {useImperial && (
                  <Input
                    type="number"
                    value={heightInches}
                    onChange={(e) => setHeightInches(e.target.value)}
                    placeholder="10"
                    className="w-20"
                  />
                )}
              </div>
            </div>
          </div>

          {result && (
            <div className="p-6 bg-secondary rounded-xl text-center">
              <p className="text-5xl font-bold mb-2">{result.bmi.toFixed(1)}</p>
              <p className={`text-xl font-medium ${getCategory(result.bmi).color}`}>
                {getCategory(result.bmi).label}
              </p>
            </div>
          )}

          <div className="p-4 bg-secondary/50 rounded-lg">
            <p className="font-medium mb-2">BMI Categories:</p>
            <ul className="text-sm space-y-1">
              <li><span className="text-blue-400">Underweight:</span> BMI less than 18.5</li>
              <li><span className="text-green-400">Normal:</span> BMI 18.5 - 24.9</li>
              <li><span className="text-yellow-400">Overweight:</span> BMI 25 - 29.9</li>
              <li><span className="text-red-400">Obese:</span> BMI 30 or greater</li>
            </ul>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default BmiCalculator;
