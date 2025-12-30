import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const TorqueConverter = () => {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("nm");

  const units = {
    nm: { name: "Newton-meters (N·m)", factor: 1 },
    lbft: { name: "Pound-feet (lb·ft)", factor: 1.35582 },
    lbin: { name: "Pound-inches (lb·in)", factor: 0.112985 },
    kgfm: { name: "Kilogram-force meters", factor: 9.80665 },
    kgfcm: { name: "Kilogram-force cm", factor: 0.0980665 },
    dyncm: { name: "Dyne-centimeters", factor: 0.0000001 },
  };

  const convert = (toUnit: string) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return "";
    const inNm = numValue * units[fromUnit as keyof typeof units].factor;
    const result = inNm / units[toUnit as keyof typeof units].factor;
    return result.toLocaleString(undefined, { maximumFractionDigits: 6 });
  };

  return (
    <>
      <Helmet>
        <title>Torque Converter - Newton-meters, Pound-feet</title>
        <meta name="description" content="Convert between torque units like Newton-meters, Pound-feet, and Kilogram-force meters." />
      </Helmet>
      <ToolLayout
        title="Torque Converter"
        description="Convert between different torque units"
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

export default TorqueConverter;
