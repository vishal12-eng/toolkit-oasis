import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const JsonToXml = () => {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const convertToXml = (obj: any, rootName = "root"): string => {
    const toXml = (data: any, name: string): string => {
      if (data === null || data === undefined) return `<${name}></${name}>`;
      if (typeof data !== 'object') return `<${name}>${String(data).replace(/[<>&'"]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;',"'":'&apos;','"':'&quot;'}[c]||c))}</${name}>`;
      if (Array.isArray(data)) return data.map(item => toXml(item, name)).join('\n');
      return `<${name}>\n${Object.entries(data).map(([k, v]) => toXml(v, k)).join('\n')}\n</${name}>`;
    };
    return `<?xml version="1.0" encoding="UTF-8"?>\n${toXml(obj, rootName)}`;
  };

  const convert = () => {
    try {
      setError("");
      const parsed = JSON.parse(input);
      return convertToXml(parsed);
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

  return (
    <>
      <Helmet>
        <title>JSON to XML Converter - Convert JSON to XML | ToolBox Pro</title>
        <meta name="description" content="Convert JSON data to XML format instantly. Free online JSON to XML converter." />
      </Helmet>
      <ToolLayout
        title="JSON to XML Converter"
        description="Convert JSON to XML format"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["json", "xml", "convert", "data"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">JSON Input</Label>
            <Textarea
              id="input"
              placeholder='{"name": "John", "age": 30}'
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={8}
              className="font-mono text-sm"
            />
            {error && <p className="text-destructive text-sm mt-2">{error}</p>}
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>XML Output</Label>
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

export default JsonToXml;
