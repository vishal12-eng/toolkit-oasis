import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const bases = [
  { value: "2", label: "Binary (Base 2)" },
  { value: "8", label: "Octal (Base 8)" },
  { value: "10", label: "Decimal (Base 10)" },
  { value: "16", label: "Hexadecimal (Base 16)" },
];

const NumberBaseConverter = () => {
  const [input, setInput] = useState("");
  const [fromBase, setFromBase] = useState("10");

  const results = useMemo(() => {
    if (!input.trim()) return null;
    try {
      const decimal = parseInt(input, parseInt(fromBase));
      if (isNaN(decimal)) return null;

      return {
        binary: decimal.toString(2),
        octal: decimal.toString(8),
        decimal: decimal.toString(10),
        hex: decimal.toString(16).toUpperCase(),
      };
    } catch {
      return null;
    }
  }, [input, fromBase]);

  const handleCopy = (value: string) => {
    navigator.clipboard.writeText(value);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Number Base Converter - Binary, Hex, Octal | ToolBox Pro</title>
        <meta name="description" content="Convert numbers between binary, octal, decimal, and hexadecimal bases." />
      </Helmet>
      <ToolLayout
        title="Number Base Converter"
        description="Convert between number bases"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["base", "binary", "hex", "convert"]}
      >
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="input" className="mb-2 block">Input Number</Label>
              <Input
                id="input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter number..."
                className="font-mono"
              />
            </div>
            <div>
              <Label className="mb-2 block">From Base</Label>
              <Select value={fromBase} onValueChange={setFromBase}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {bases.map(b => (
                    <SelectItem key={b.value} value={b.value}>{b.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {results && (
            <div className="space-y-3">
              {[
                { label: "Binary (Base 2)", value: results.binary },
                { label: "Octal (Base 8)", value: results.octal },
                { label: "Decimal (Base 10)", value: results.decimal },
                { label: "Hexadecimal (Base 16)", value: results.hex },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-4 p-4 bg-secondary rounded-lg">
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className="font-mono text-lg break-all">{item.value}</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => handleCopy(item.value)}>
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default NumberBaseConverter;
