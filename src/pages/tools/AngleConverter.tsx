import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const AngleConverter = () => {
  const [value, setValue] = useState("180");
  const [fromUnit, setFromUnit] = useState("degrees");

  const units: Record<string, { name: string; toDegrees: number }> = {
    degrees: { name: "Degrees (°)", toDegrees: 1 },
    radians: { name: "Radians (rad)", toDegrees: 180 / Math.PI },
    gradians: { name: "Gradians (gon)", toDegrees: 0.9 },
    turns: { name: "Turns", toDegrees: 360 },
    arcminutes: { name: "Arc Minutes (')", toDegrees: 1 / 60 },
    arcseconds: { name: 'Arc Seconds (")', toDegrees: 1 / 3600 },
  };

  const convert = (to: string): string => {
    const num = parseFloat(value);
    if (isNaN(num)) return "0";
    const degrees = num * units[fromUnit].toDegrees;
    const result = degrees / units[to].toDegrees;
    return result.toLocaleString(undefined, { maximumFractionDigits: 8 });
  };

  return (
    <>
      <Helmet>
        <title>Angle Converter - Convert Angle Units | ToolBox Pro</title>
        <meta name="description" content="Convert between angle units like degrees, radians, gradians. Free online angle converter." />
      </Helmet>
      <ToolLayout
        title="Angle Converter"
        description="Convert between angle units"
        category="Unit Converters"
        categoryPath="/category/converters"
        keywords={["angle", "convert", "degrees", "radians"]}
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

export default AngleConverter;
