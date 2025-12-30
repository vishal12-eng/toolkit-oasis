import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const DensityConverter = () => {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("kgm3");

  const units = {
    kgm3: { name: "kg/m³", factor: 1 },
    gcm3: { name: "g/cm³", factor: 1000 },
    kgl: { name: "kg/L", factor: 1000 },
    gl: { name: "g/L", factor: 1 },
    lbft3: { name: "lb/ft³", factor: 16.0185 },
    lbin3: { name: "lb/in³", factor: 27679.9 },
    lbgal: { name: "lb/gal (US)", factor: 119.826 },
  };

  const convert = (toUnit: string) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return "";
    const inKgM3 = numValue * units[fromUnit as keyof typeof units].factor;
    const result = inKgM3 / units[toUnit as keyof typeof units].factor;
    return result.toLocaleString(undefined, { maximumFractionDigits: 6 });
  };

  return (
    <>
      <Helmet>
        <title>Density Converter - kg/m³, g/cm³, lb/ft³</title>
        <meta name="description" content="Convert between density units like kg/m³, g/cm³, g/L, and lb/ft³." />
      </Helmet>
      <ToolLayout
        title="Density Converter"
        description="Convert between different density units"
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

export default DensityConverter;
