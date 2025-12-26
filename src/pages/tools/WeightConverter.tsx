import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const units = {
  kg: { name: "Kilograms", factor: 1 },
  g: { name: "Grams", factor: 0.001 },
  mg: { name: "Milligrams", factor: 0.000001 },
  lb: { name: "Pounds", factor: 0.453592 },
  oz: { name: "Ounces", factor: 0.0283495 },
  t: { name: "Metric Tons", factor: 1000 },
  st: { name: "Stone", factor: 6.35029 },
};

const WeightConverter = () => {
  const [value, setValue] = useState("1");
  const [fromUnit, setFromUnit] = useState("kg");
  const [toUnit, setToUnit] = useState("lb");

  const convert = (): string => {
    const num = parseFloat(value);
    if (isNaN(num)) return "";
    const kg = num * units[fromUnit as keyof typeof units].factor;
    const result = kg / units[toUnit as keyof typeof units].factor;
    return result.toLocaleString(undefined, { maximumFractionDigits: 6 });
  };

  return (
    <>
      <Helmet>
        <title>Weight Converter - Convert Weight Units | ToolBox Pro</title>
        <meta name="description" content="Convert between weight units: kilograms, pounds, ounces, grams, and more." />
      </Helmet>
      <ToolLayout
        title="Weight Converter"
        description="Convert between weight units"
        category="Unit Converters"
        categoryPath="/category/converters"
        keywords={["weight", "kg", "pounds", "ounces"]}
      >
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="value" className="mb-2 block">Value</Label>
              <Input
                id="value"
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="text-lg"
              />
            </div>
            <div>
              <Label className="mb-2 block">From</Label>
              <Select value={fromUnit} onValueChange={setFromUnit}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(units).map(([key, { name }]) => (
                    <SelectItem key={key} value={key}>{name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label className="mb-2 block">Result</Label>
              <div className="p-4 bg-secondary rounded-lg text-2xl font-mono">
                {convert() || "0"}
              </div>
            </div>
            <div>
              <Label className="mb-2 block">To</Label>
              <Select value={toUnit} onValueChange={setToUnit}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(units).map(([key, { name }]) => (
                    <SelectItem key={key} value={key}>{name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="p-4 bg-secondary/50 rounded-lg text-center text-lg">
            {value} {units[fromUnit as keyof typeof units].name} = {convert()} {units[toUnit as keyof typeof units].name}
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default WeightConverter;
