import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const CsvToJson = () => {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const convert = (): string => {
    try {
      setError("");
      if (!input.trim()) return "";
      
      const lines = input.trim().split('\n');
      if (lines.length < 2) throw new Error("CSV must have headers and at least one row");
      
      const parseRow = (row: string): string[] => {
        const result: string[] = [];
        let current = '';
        let inQuotes = false;
        
        for (let i = 0; i < row.length; i++) {
          const char = row[i];
          if (char === '"') {
            if (inQuotes && row[i + 1] === '"') {
              current += '"';
              i++;
            } else {
              inQuotes = !inQuotes;
            }
          } else if (char === ',' && !inQuotes) {
            result.push(current.trim());
            current = '';
          } else {
            current += char;
          }
        }
        result.push(current.trim());
        return result;
      };
      
      const headers = parseRow(lines[0]);
      const data = lines.slice(1).map(line => {
        const values = parseRow(line);
        return headers.reduce((obj, header, i) => {
          obj[header] = values[i] || '';
          return obj;
        }, {} as Record<string, string>);
      });
      
      return JSON.stringify(data, null, 2);
    } catch (e: any) {
      setError(e.message);
      return "";
    }
  };

  const output = convert();

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>CSV to JSON Converter - Convert CSV to JSON | ToolBox Pro</title>
        <meta name="description" content="Convert CSV data to JSON format instantly. Free online CSV to JSON converter." />
      </Helmet>
      <ToolLayout
        title="CSV to JSON Converter"
        description="Convert CSV to JSON format"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["csv", "json", "convert", "data"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">CSV Input</Label>
            <Textarea
              id="input"
              placeholder="name,age,city&#10;John,30,NYC&#10;Jane,25,LA"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={8}
              className="font-mono text-sm"
            />
            {error && <p className="text-destructive text-sm mt-2">{error}</p>}
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>JSON Output</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />Copy
              </Button>
            </div>
            <Textarea value={output} readOnly rows={8} className="font-mono text-sm bg-secondary" />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default CsvToJson;
