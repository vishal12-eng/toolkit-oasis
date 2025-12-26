import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const units = {
  mps: { name: "Meters/second", factor: 1 },
  kmh: { name: "Kilometers/hour", factor: 0.277778 },
  mph: { name: "Miles/hour", factor: 0.44704 },
  fps: { name: "Feet/second", factor: 0.3048 },
  knot: { name: "Knots", factor: 0.514444 },
  mach: { name: "Mach", factor: 343 },
};

const SpeedConverter = () => {
  const [value, setValue] = useState("100");
  const [fromUnit, setFromUnit] = useState("kmh");
  const [toUnit, setToUnit] = useState("mph");

  const convert = (): string => {
    const num = parseFloat(value);
    if (isNaN(num)) return "";
    const mps = num * units[fromUnit as keyof typeof units].factor;
    const result = mps / units[toUnit as keyof typeof units].factor;
    return result.toLocaleString(undefined, { maximumFractionDigits: 4 });
  };

  return (
    <>
      <Helmet>
        <title>Speed Converter - Convert Speed Units | ToolBox Pro</title>
        <meta name="description" content="Convert between speed units: km/h, mph, m/s, knots, and more." />
      </Helmet>
      <ToolLayout
        title="Speed Converter"
        description="Convert between speed units"
        category="Unit Converters"
        categoryPath="/category/converters"
        keywords={["speed", "mph", "kmh", "velocity"]}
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

export default SpeedConverter;
