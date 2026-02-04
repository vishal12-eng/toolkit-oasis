import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const conversions = {
  length: [
    { from: "m", to: "ft", factor: 3.28084, fromName: "Meters", toName: "Feet" },
    { from: "km", to: "mi", factor: 0.621371, fromName: "Kilometers", toName: "Miles" },
    { from: "cm", to: "in", factor: 0.393701, fromName: "Centimeters", toName: "Inches" },
  ],
  weight: [
    { from: "kg", to: "lbs", factor: 2.20462, fromName: "Kilograms", toName: "Pounds" },
    { from: "g", to: "oz", factor: 0.035274, fromName: "Grams", toName: "Ounces" },
  ],
  volume: [
    { from: "L", to: "gal", factor: 0.264172, fromName: "Liters", toName: "Gallons" },
    { from: "ml", to: "floz", factor: 0.033814, fromName: "Milliliters", toName: "Fl Ounces" },
  ],
  temperature: [
    { from: "°C", to: "°F", formula: "c", fromName: "Celsius", toName: "Fahrenheit" },
  ]
};

const MetricImperial = () => {
  const [values, setValues] = useState<Record<string, { metric: string; imperial: string }>>({});

  const convert = (category: string, index: number, value: string, isMetric: boolean) => {
    const key = `${category}-${index}`;
    const conv = (conversions as any)[category][index];

    if (category === "temperature") {
      if (isMetric) {
        const c = parseFloat(value);
        const f = isNaN(c) ? "" : ((c * 9/5) + 32).toFixed(2);
        setValues({ ...values, [key]: { metric: value, imperial: f } });
      } else {
        const f = parseFloat(value);
        const c = isNaN(f) ? "" : ((f - 32) * 5/9).toFixed(2);
        setValues({ ...values, [key]: { metric: c, imperial: value } });
      }
    } else {
      if (isMetric) {
        const result = parseFloat(value) * conv.factor;
        setValues({ ...values, [key]: { metric: value, imperial: isNaN(result) ? "" : result.toFixed(4) } });
      } else {
        const result = parseFloat(value) / conv.factor;
        setValues({ ...values, [key]: { metric: isNaN(result) ? "" : result.toFixed(4), imperial: value } });
      }
    }
  };

  const getValue = (category: string, index: number, isMetric: boolean) => {
    const key = `${category}-${index}`;
    return values[key]?.[isMetric ? "metric" : "imperial"] || "";
  };

  const renderConversions = (category: string) => {
    return (conversions as any)[category].map((conv: any, i: number) => (
      <div key={i} className="grid grid-cols-2 gap-4 p-4 bg-secondary/30 rounded-lg">
        <div>
          <Label className="text-xs">{conv.fromName} ({conv.from})</Label>
          <Input
            type="number"
            value={getValue(category, i, true)}
            onChange={(e) => convert(category, i, e.target.value, true)}
            className="mt-1"
            placeholder="0"
          />
        </div>
        <div>
          <Label className="text-xs">{conv.toName} ({conv.to})</Label>
          <Input
            type="number"
            value={getValue(category, i, false)}
            onChange={(e) => convert(category, i, e.target.value, false)}
            className="mt-1"
            placeholder="0"
          />
        </div>
      </div>
    ));
  };

  return (
    <ToolLayout
      title="Metric to Imperial Converter"
      description="Convert between metric and imperial units for length, weight, volume, and temperature"
      category="Unit Converters"
      categoryPath="/category/converters"
      keywords={["metric to imperial", "unit converter", "measurement converter", "metric converter"]}
      faqs={[
        { question: "Which countries use imperial?", answer: "Mainly the US, UK (partially), and a few others." },
        { question: "Is metric more accurate?", answer: "Both are equally accurate; metric is more standardized globally." }
      ]}
      howItWorks={[
        { step: 1, title: "Choose Category", description: "Select length, weight, volume, or temperature" },
        { step: 2, title: "Enter Value", description: "Type in either metric or imperial field" },
        { step: 3, title: "Get Conversion", description: "See instant conversion in the other field" }
      ]}
    >
      <Tabs defaultValue="length" className="w-full">
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="length">Length</TabsTrigger>
          <TabsTrigger value="weight">Weight</TabsTrigger>
          <TabsTrigger value="volume">Volume</TabsTrigger>
          <TabsTrigger value="temperature">Temp</TabsTrigger>
        </TabsList>

        <TabsContent value="length" className="space-y-4 mt-4">
          {renderConversions("length")}
        </TabsContent>

        <TabsContent value="weight" className="space-y-4 mt-4">
          {renderConversions("weight")}
        </TabsContent>

        <TabsContent value="volume" className="space-y-4 mt-4">
          {renderConversions("volume")}
        </TabsContent>

        <TabsContent value="temperature" className="space-y-4 mt-4">
          {renderConversions("temperature")}
        </TabsContent>
      </Tabs>
    </ToolLayout>
  );
};

export default MetricImperial;
