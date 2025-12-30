import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const FuelEconomyConverter = () => {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("mpg");

  const convert = (toUnit: string) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue) || numValue === 0) return "";

    // Convert to L/100km as base
    let lPer100km: number;
    
    if (fromUnit === "mpg") {
      lPer100km = 235.215 / numValue;
    } else if (fromUnit === "mpgUK") {
      lPer100km = 282.481 / numValue;
    } else if (fromUnit === "kmpl") {
      lPer100km = 100 / numValue;
    } else {
      lPer100km = numValue;
    }

    // Convert from L/100km to target
    if (toUnit === "mpg") {
      return (235.215 / lPer100km).toFixed(2);
    } else if (toUnit === "mpgUK") {
      return (282.481 / lPer100km).toFixed(2);
    } else if (toUnit === "kmpl") {
      return (100 / lPer100km).toFixed(2);
    } else {
      return lPer100km.toFixed(2);
    }
  };

  const units = [
    { key: "mpg", name: "Miles per gallon (US)" },
    { key: "mpgUK", name: "Miles per gallon (UK)" },
    { key: "lPer100km", name: "Liters per 100 km" },
    { key: "kmpl", name: "Kilometers per liter" },
  ];

  return (
    <>
      <Helmet>
        <title>Fuel Economy Converter - MPG to L/100km</title>
        <meta name="description" content="Convert between fuel economy units like MPG, L/100km, and km/L." />
      </Helmet>
      <ToolLayout
        title="Fuel Economy Converter"
        description="Convert between different fuel economy measurements"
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
                  {units.map((unit) => (
                    <SelectItem key={unit.key} value={unit.key}>{unit.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Card>
            <CardContent className="p-4">
              <div className="grid gap-3">
                {units.map((unit) => (
                  <div key={unit.key} className="flex justify-between items-center py-2 border-b last:border-0">
                    <span className="text-muted-foreground">{unit.name}</span>
                    <span className="font-mono font-medium">{convert(unit.key) || "0"}</span>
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

export default FuelEconomyConverter;
