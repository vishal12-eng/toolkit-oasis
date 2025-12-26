import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const units = {
  m: { name: "Meters", factor: 1 },
  km: { name: "Kilometers", factor: 1000 },
  cm: { name: "Centimeters", factor: 0.01 },
  mm: { name: "Millimeters", factor: 0.001 },
  mi: { name: "Miles", factor: 1609.344 },
  yd: { name: "Yards", factor: 0.9144 },
  ft: { name: "Feet", factor: 0.3048 },
  in: { name: "Inches", factor: 0.0254 },
  nm: { name: "Nautical Miles", factor: 1852 },
};

const LengthConverter = () => {
  const [value, setValue] = useState("1");
  const [fromUnit, setFromUnit] = useState("m");
  const [toUnit, setToUnit] = useState("ft");

  const convert = (): string => {
    const num = parseFloat(value);
    if (isNaN(num)) return "";
    const meters = num * units[fromUnit as keyof typeof units].factor;
    const result = meters / units[toUnit as keyof typeof units].factor;
    return result.toLocaleString(undefined, { maximumFractionDigits: 6 });
  };

  return (
    <>
      <Helmet>
        <title>Length Converter - Convert Length Units | ToolBox Pro</title>
        <meta name="description" content="Convert between length units: meters, feet, inches, miles, kilometers, and more." />
      </Helmet>
      <ToolLayout
        title="Length Converter"
        description="Convert between length units"
        category="Unit Converters"
        categoryPath="/category/converters"
        keywords={["length", "meters", "feet", "inches"]}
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

export default LengthConverter;
