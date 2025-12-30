import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

const YamlToJson = () => {
  const [yaml, setYaml] = useState("");
  const [json, setJson] = useState("");

  const convert = () => {
    try {
      // Simple YAML parser for basic cases
      const lines = yaml.split('\n').filter(l => l.trim() && !l.trim().startsWith('#'));
      const result: Record<string, any> = {};
      let currentKey = "";
      
      lines.forEach(line => {
        const match = line.match(/^(\s*)([^:]+):\s*(.*)$/);
        if (match) {
          const [, indent, key, value] = match;
          if (value) {
            result[key.trim()] = value.trim().replace(/^["']|["']$/g, '');
          } else {
            currentKey = key.trim();
            result[currentKey] = {};
          }
        }
      });
      
      setJson(JSON.stringify(result, null, 2));
      toast.success("Converted!");
    } catch (e) {
      toast.error("Invalid YAML");
    }
  };

  return (
    <>
      <Helmet><title>YAML to JSON Converter</title></Helmet>
      <ToolLayout title="YAML to JSON Converter" description="Convert YAML to JSON format" category="Developer Tools" categoryPath="/category/developer">
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div><Label>YAML</Label><Textarea value={yaml} onChange={(e) => setYaml(e.target.value)} className="min-h-[300px] font-mono" placeholder="name: John&#10;age: 30" /></div>
            <div><Label>JSON</Label><Textarea value={json} readOnly className="min-h-[300px] font-mono" /></div>
          </div>
          <div className="flex gap-2">
            <Button onClick={convert}>Convert</Button>
            <Button variant="outline" onClick={() => { navigator.clipboard.writeText(json); toast.success("Copied!"); }}><Copy className="h-4 w-4 mr-2" />Copy JSON</Button>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};
export default YamlToJson;
