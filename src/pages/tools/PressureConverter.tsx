import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const PressureConverter = () => {
  const [value, setValue] = useState("1");
  const [fromUnit, setFromUnit] = useState("bar");

  const units: Record<string, { name: string; toPascal: number }> = {
    pascal: { name: "Pascal (Pa)", toPascal: 1 },
    kilopascal: { name: "Kilopascal (kPa)", toPascal: 1000 },
    bar: { name: "Bar", toPascal: 100000 },
    psi: { name: "PSI", toPascal: 6894.76 },
    atm: { name: "Atmosphere (atm)", toPascal: 101325 },
    mmhg: { name: "mmHg (Torr)", toPascal: 133.322 },
    inhg: { name: "inHg", toPascal: 3386.39 },
  };

  const convert = (to: string): string => {
    const num = parseFloat(value);
    if (isNaN(num)) return "0";
    const pascal = num * units[fromUnit].toPascal;
    const result = pascal / units[to].toPascal;
    return result.toLocaleString(undefined, { maximumFractionDigits: 6 });
  };

  return (
    <>
      <Helmet>
        <title>Pressure Converter - Convert Pressure Units | ToolBox Pro</title>
        <meta name="description" content="Convert between pressure units like bar, PSI, atmosphere. Free online pressure converter." />
      </Helmet>
      <ToolLayout
        title="Pressure Converter"
        description="Convert between pressure units"
        category="Unit Converters"
        categoryPath="/category/converters"
        keywords={["pressure", "convert", "bar", "psi", "atmosphere"]}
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

export default PressureConverter;
