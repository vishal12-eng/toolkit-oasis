import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const AreaConverter = () => {
  const [value, setValue] = useState("1");
  const [fromUnit, setFromUnit] = useState("sqm");

  const units: Record<string, { name: string; toSqM: number }> = {
    sqm: { name: "Square Meters (m²)", toSqM: 1 },
    sqkm: { name: "Square Kilometers (km²)", toSqM: 1000000 },
    sqft: { name: "Square Feet (ft²)", toSqM: 0.092903 },
    sqyd: { name: "Square Yards (yd²)", toSqM: 0.836127 },
    sqmi: { name: "Square Miles (mi²)", toSqM: 2589988 },
    acre: { name: "Acres", toSqM: 4046.86 },
    hectare: { name: "Hectares (ha)", toSqM: 10000 },
    sqin: { name: "Square Inches (in²)", toSqM: 0.00064516 },
  };

  const convert = (to: string): string => {
    const num = parseFloat(value);
    if (isNaN(num)) return "0";
    const sqM = num * units[fromUnit].toSqM;
    const result = sqM / units[to].toSqM;
    return result.toLocaleString(undefined, { maximumFractionDigits: 6 });
  };

  return (
    <>
      <Helmet>
        <title>Area Converter - Convert Square Units | ToolBox Pro</title>
        <meta name="description" content="Convert between area units like square meters, acres, hectares. Free online area converter." />
      </Helmet>
      <ToolLayout
        title="Area Converter"
        description="Convert between area units"
        category="Unit Converters"
        categoryPath="/category/converters"
        keywords={["area", "square", "convert", "hectare", "acre"]}
      >
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="value" className="mb-2 block">Value</Label>
              <Input
                id="value"
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
            </div>
            <div>
              <Label className="mb-2 block">From Unit</Label>
              <Select value={fromUnit} onValueChange={setFromUnit}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(units).map(([key, { name }]) => (
                    <SelectItem key={key} value={key}>{name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            {Object.entries(units).map(([key, { name }]) => (
              <Card key={key} className={key === fromUnit ? "border-primary" : ""}>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-primary">{convert(key)}</div>
                  <div className="text-sm text-muted-foreground">{name}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default AreaConverter;
