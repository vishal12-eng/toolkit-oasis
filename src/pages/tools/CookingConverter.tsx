import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const CookingConverter = () => {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("cup");

  const units: Record<string, { name: string; ml: number }> = {
    cup: { name: "Cup", ml: 236.588 },
    tbsp: { name: "Tablespoon", ml: 14.787 },
    tsp: { name: "Teaspoon", ml: 4.929 },
    floz: { name: "Fluid Ounce", ml: 29.574 },
    ml: { name: "Milliliter", ml: 1 },
    l: { name: "Liter", ml: 1000 },
    pint: { name: "Pint", ml: 473.176 },
    quart: { name: "Quart", ml: 946.353 },
    gallon: { name: "Gallon", ml: 3785.41 },
  };

  const convert = (toUnit: string) => {
    const v = parseFloat(value);
    if (isNaN(v)) return "";
    const ml = v * units[fromUnit].ml;
    return (ml / units[toUnit].ml).toFixed(3);
  };

  return (
    <>
      <Helmet><title>Cooking Units Converter</title></Helmet>
      <ToolLayout title="Cooking Units Converter" description="Convert cooking measurements" category="Unit Converters" categoryPath="/category/converters">
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><Label>Value</Label><Input type="number" value={value} onChange={(e) => setValue(e.target.value)} /></div>
            <div><Label>From</Label>
              <Select value={fromUnit} onValueChange={setFromUnit}><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{Object.entries(units).map(([k, u]) => <SelectItem key={k} value={k}>{u.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
          <Card><CardContent className="p-4">
            <div className="grid gap-2">{Object.entries(units).map(([k, u]) => (
              <div key={k} className="flex justify-between py-2 border-b last:border-0">
                <span className="text-muted-foreground">{u.name}</span>
                <span className="font-mono">{convert(k) || "0"}</span>
              </div>
            ))}</div>
          </CardContent></Card>
        </div>
      </ToolLayout>
    </>
  );
};
export default CookingConverter;
