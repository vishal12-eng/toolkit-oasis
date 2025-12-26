import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const units = {
  l: { name: "Liters", factor: 1 },
  ml: { name: "Milliliters", factor: 0.001 },
  gal: { name: "Gallons (US)", factor: 3.78541 },
  qt: { name: "Quarts", factor: 0.946353 },
  pt: { name: "Pints", factor: 0.473176 },
  cup: { name: "Cups", factor: 0.236588 },
  floz: { name: "Fluid Ounces", factor: 0.0295735 },
  tbsp: { name: "Tablespoons", factor: 0.0147868 },
  tsp: { name: "Teaspoons", factor: 0.00492892 },
  m3: { name: "Cubic Meters", factor: 1000 },
};

const VolumeConverter = () => {
  const [value, setValue] = useState("1");
  const [fromUnit, setFromUnit] = useState("l");
  const [toUnit, setToUnit] = useState("gal");

  const convert = (): string => {
    const num = parseFloat(value);
    if (isNaN(num)) return "";
    const liters = num * units[fromUnit as keyof typeof units].factor;
    const result = liters / units[toUnit as keyof typeof units].factor;
    return result.toLocaleString(undefined, { maximumFractionDigits: 6 });
  };

  return (
    <>
      <Helmet>
        <title>Volume Converter - Convert Volume Units | ToolBox Pro</title>
        <meta name="description" content="Convert between volume units: liters, gallons, cups, milliliters, and more." />
      </Helmet>
      <ToolLayout
        title="Volume Converter"
        description="Convert between volume units"
        category="Unit Converters"
        categoryPath="/category/converters"
        keywords={["volume", "liters", "gallons", "cups"]}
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

export default VolumeConverter;
