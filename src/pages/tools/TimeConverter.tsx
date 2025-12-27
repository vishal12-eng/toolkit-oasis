import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const TimeConverter = () => {
  const [value, setValue] = useState("1");
  const [fromUnit, setFromUnit] = useState("hours");

  const units: Record<string, { name: string; toSeconds: number }> = {
    milliseconds: { name: "Milliseconds", toSeconds: 0.001 },
    seconds: { name: "Seconds", toSeconds: 1 },
    minutes: { name: "Minutes", toSeconds: 60 },
    hours: { name: "Hours", toSeconds: 3600 },
    days: { name: "Days", toSeconds: 86400 },
    weeks: { name: "Weeks", toSeconds: 604800 },
    months: { name: "Months (30 days)", toSeconds: 2592000 },
    years: { name: "Years (365 days)", toSeconds: 31536000 },
  };

  const convert = (to: string): string => {
    const num = parseFloat(value);
    if (isNaN(num)) return "0";
    const seconds = num * units[fromUnit].toSeconds;
    const result = seconds / units[to].toSeconds;
    return result.toLocaleString(undefined, { maximumFractionDigits: 6 });
  };

  return (
    <>
      <Helmet>
        <title>Time Converter - Convert Time Units | ToolBox Pro</title>
        <meta name="description" content="Convert between time units like seconds, minutes, hours, days. Free online time converter." />
      </Helmet>
      <ToolLayout
        title="Time Converter"
        description="Convert between time units"
        category="Unit Converters"
        categoryPath="/category/converters"
        keywords={["time", "convert", "seconds", "hours", "days"]}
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

export default TimeConverter;
