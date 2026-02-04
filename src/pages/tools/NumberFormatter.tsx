import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Copy, Hash } from "lucide-react";
import { toast } from "sonner";

const locales = [
  { code: "en-US", name: "US English (1,234.56)" },
  { code: "en-GB", name: "UK English (1,234.56)" },
  { code: "de-DE", name: "German (1.234,56)" },
  { code: "fr-FR", name: "French (1 234,56)" },
  { code: "es-ES", name: "Spanish (1.234,56)" },
  { code: "ja-JP", name: "Japanese (1,234.56)" },
  { code: "zh-CN", name: "Chinese (1,234.56)" },
  { code: "hi-IN", name: "Hindi (1,23,456.78)" },
];

const NumberFormatter = () => {
  const [input, setInput] = useState("");
  const [locale, setLocale] = useState("en-US");
  const [decimals, setDecimals] = useState(2);
  const [output, setOutput] = useState("");

  const formatNumber = () => {
    const num = parseFloat(input.replace(/,/g, ""));
    if (isNaN(num)) {
      toast.error("Please enter a valid number");
      return;
    }

    const formatted = new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(num);

    setOutput(formatted);
    toast.success("Number formatted!");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <ToolLayout
      title="Number Formatter"
      description="Format numbers with thousands separators and locale-specific formatting"
      category="Math & Calculators"
      categoryPath="/category/math"
      keywords={["number formatter", "format numbers", "thousands separator", "number localization"]}
      faqs={[
        { question: "Why format numbers?", answer: "Formatted numbers are easier to read, especially for large values." },
        { question: "What's locale formatting?", answer: "Different countries use different separators (comma vs period)." }
      ]}
      howItWorks={[
        { step: 1, title: "Enter Number", description: "Type any number" },
        { step: 2, title: "Choose Format", description: "Select locale and decimal places" },
        { step: 3, title: "Format", description: "Get the formatted number" }
      ]}
    >
      <div className="space-y-6">
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <Label>Number</Label>
            <Input
              placeholder="1234567.89"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label>Locale</Label>
            <Select value={locale} onValueChange={setLocale}>
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {locales.map(l => (
                  <SelectItem key={l.code} value={l.code}>{l.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Decimal Places</Label>
            <Input
              type="number"
              value={decimals}
              onChange={(e) => setDecimals(parseInt(e.target.value) || 0)}
              className="mt-2"
              min={0}
              max={10}
            />
          </div>
        </div>

        <Button onClick={formatNumber}>
          <Hash className="w-4 h-4 mr-2" />
          Format Number
        </Button>

        {output && (
          <div className="p-6 bg-secondary/50 rounded-lg text-center">
            <p className="text-3xl font-bold font-mono">{output}</p>
            <Button variant="outline" size="sm" onClick={copyToClipboard} className="mt-4">
              <Copy className="w-4 h-4 mr-2" />
              Copy
            </Button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default NumberFormatter;
