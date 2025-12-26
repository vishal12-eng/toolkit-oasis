import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const units = {
  b: { name: "Bytes", factor: 1 },
  kb: { name: "Kilobytes", factor: 1024 },
  mb: { name: "Megabytes", factor: 1024 ** 2 },
  gb: { name: "Gigabytes", factor: 1024 ** 3 },
  tb: { name: "Terabytes", factor: 1024 ** 4 },
  pb: { name: "Petabytes", factor: 1024 ** 5 },
  bit: { name: "Bits", factor: 0.125 },
  kbit: { name: "Kilobits", factor: 128 },
  mbit: { name: "Megabits", factor: 131072 },
  gbit: { name: "Gigabits", factor: 134217728 },
};

const DataStorageConverter = () => {
  const [value, setValue] = useState("1");
  const [fromUnit, setFromUnit] = useState("gb");
  const [toUnit, setToUnit] = useState("mb");

  const convert = (): string => {
    const num = parseFloat(value);
    if (isNaN(num)) return "";
    const bytes = num * units[fromUnit as keyof typeof units].factor;
    const result = bytes / units[toUnit as keyof typeof units].factor;
    return result.toLocaleString(undefined, { maximumFractionDigits: 6 });
  };

  return (
    <>
      <Helmet>
        <title>Data Storage Converter - Convert Bytes, KB, MB, GB | ToolBox Pro</title>
        <meta name="description" content="Convert between data storage units: bytes, KB, MB, GB, TB, and bits." />
      </Helmet>
      <ToolLayout
        title="Data Storage Converter"
        description="Convert between bytes, KB, MB, GB"
        category="Unit Converters"
        categoryPath="/category/converters"
        keywords={["data", "bytes", "gigabytes", "storage"]}
      >
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="value" className="mb-2 block">Value</Label>
              <Input
                id="value"
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="text-lg"
              />
            </div>
            <div>
              <Label className="mb-2 block">From</Label>
              <Select value={fromUnit} onValueChange={setFromUnit}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(units).map(([key, { name }]) => (
                    <SelectItem key={key} value={key}>{name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label className="mb-2 block">Result</Label>
              <div className="p-4 bg-secondary rounded-lg text-2xl font-mono">
                {convert() || "0"}
              </div>
            </div>
            <div>
              <Label className="mb-2 block">To</Label>
              <Select value={toUnit} onValueChange={setToUnit}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(units).map(([key, { name }]) => (
                    <SelectItem key={key} value={key}>{name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="p-4 bg-secondary/50 rounded-lg text-center text-lg">
            {value} {units[fromUnit as keyof typeof units].name} = {convert()} {units[toUnit as keyof typeof units].name}
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default DataStorageConverter;
