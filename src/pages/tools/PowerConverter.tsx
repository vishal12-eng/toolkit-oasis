import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const PowerConverter = () => {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("w");

  const units = {
    w: { name: "Watts (W)", factor: 1 },
    kw: { name: "Kilowatts (kW)", factor: 1000 },
    mw: { name: "Megawatts (MW)", factor: 1000000 },
    hp: { name: "Horsepower (hp)", factor: 745.7 },
    ps: { name: "Metric Horsepower (PS)", factor: 735.5 },
    btu: { name: "BTU/hour", factor: 0.293071 },
    ftlb: { name: "Foot-pounds/second", factor: 1.35582 },
  };

  const convert = (toUnit: string) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return "";
    const inWatts = numValue * units[fromUnit as keyof typeof units].factor;
    const result = inWatts / units[toUnit as keyof typeof units].factor;
    return result.toLocaleString(undefined, { maximumFractionDigits: 6 });
  };

  return (
    <>
      <Helmet>
        <title>Power Converter - Watts, Kilowatts, Horsepower</title>
        <meta name="description" content="Convert between power units like Watts, Kilowatts, Horsepower, and BTU." />
      </Helmet>
      <ToolLayout
        title="Power Converter"
        description="Convert between different power units"
        category="Unit Converters"
        categoryPath="/category/converters"
      >
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="value">Value</Label>
              <Input
                id="value"
                type="number"
                placeholder="Enter value"
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="from">From Unit</Label>
              <Select value={fromUnit} onValueChange={setFromUnit}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(units).map(([key, unit]) => (
                    <SelectItem key={key} value={key}>{unit.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Card>
            <CardContent className="p-4">
              <div className="grid gap-3">
                {Object.entries(units).map(([key, unit]) => (
                  <div key={key} className="flex justify-between items-center py-2 border-b last:border-0">
                    <span className="text-muted-foreground">{unit.name}</span>
                    <span className="font-mono font-medium">{convert(key) || "0"}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default PowerConverter;
