import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy, Download } from "lucide-react";

const JsonToCsv = () => {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const convert = (): string => {
    try {
      setError("");
      const parsed = JSON.parse(input);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        throw new Error("Input must be an array of objects");
      }
      
      const headers = [...new Set(parsed.flatMap(obj => Object.keys(obj)))];
      const escape = (val: any) => {
        const str = val === null || val === undefined ? '' : String(val);
        return str.includes(',') || str.includes('"') || str.includes('\n') 
          ? `"${str.replace(/"/g, '""')}"` 
          : str;
      };
      
      const rows = parsed.map(obj => headers.map(h => escape(obj[h])).join(','));
      return [headers.join(','), ...rows].join('\n');
    } catch (e: any) {
      setError(e.message);
      return "";
    }
  };

  const output = input ? convert() : "";

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  const handleDownload = () => {
    const blob = new Blob([output], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Helmet>
        <title>JSON to CSV Converter - Convert JSON to CSV | ToolBox Pro</title>
        <meta name="description" content="Convert JSON arrays to CSV format. Download as CSV file or copy to clipboard." />
      </Helmet>
      <ToolLayout
        title="JSON to CSV Converter"
        description="Convert JSON to CSV format"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["json", "csv", "convert", "data"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">JSON Input (array of objects)</Label>
            <Textarea
              id="input"
              placeholder='[{"name": "John", "age": 30}, {"name": "Jane", "age": 25}]'
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={8}
              className="font-mono text-sm"
            />
            {error && <p className="text-destructive text-sm mt-2">{error}</p>}
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>CSV Output</Label>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                  <Copy className="w-4 h-4 mr-2" />Copy
                </Button>
                <Button variant="ghost" size="sm" onClick={handleDownload} disabled={!output}>
                  <Download className="w-4 h-4 mr-2" />Download
                </Button>
              </div>
            </div>
            <Textarea value={output} readOnly rows={8} className="font-mono text-sm bg-secondary" />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default JsonToCsv;
