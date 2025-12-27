import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const EnergyConverter = () => {
  const [value, setValue] = useState("1");
  const [fromUnit, setFromUnit] = useState("joule");

  const units: Record<string, { name: string; toJoules: number }> = {
    joule: { name: "Joules (J)", toJoules: 1 },
    kilojoule: { name: "Kilojoules (kJ)", toJoules: 1000 },
    calorie: { name: "Calories (cal)", toJoules: 4.184 },
    kilocalorie: { name: "Kilocalories (kcal)", toJoules: 4184 },
    wh: { name: "Watt-hours (Wh)", toJoules: 3600 },
    kwh: { name: "Kilowatt-hours (kWh)", toJoules: 3600000 },
    ev: { name: "Electron-volts (eV)", toJoules: 1.602e-19 },
    btu: { name: "BTU", toJoules: 1055.06 },
  };

  const convert = (to: string): string => {
    const num = parseFloat(value);
    if (isNaN(num)) return "0";
    const joules = num * units[fromUnit].toJoules;
    const result = joules / units[to].toJoules;
    return result.toLocaleString(undefined, { maximumFractionDigits: 6 });
  };

  return (
    <>
      <Helmet>
        <title>Energy Converter - Convert Energy Units | ToolBox Pro</title>
        <meta name="description" content="Convert between energy units like joules, calories, kWh. Free online energy converter." />
      </Helmet>
      <ToolLayout
        title="Energy Converter"
        description="Convert between energy units"
        category="Unit Converters"
        categoryPath="/category/converters"
        keywords={["energy", "convert", "joules", "calories", "kwh"]}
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

export default EnergyConverter;
