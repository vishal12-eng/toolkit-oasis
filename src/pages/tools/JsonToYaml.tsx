import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const JsonToYaml = () => {
  const [json, setJson] = useState("");
  const [yaml, setYaml] = useState("");

  const convert = () => {
    try {
      const obj = JSON.parse(json);
      const toYaml = (o: any, indent = 0): string => {
        const space = "  ".repeat(indent);
        if (Array.isArray(o)) {
          return o.map(v => `${space}- ${typeof v === "object" ? "\n" + toYaml(v, indent + 1) : v}`).join("\n");
        }
        if (typeof o === "object" && o !== null) {
          return Object.entries(o).map(([k, v]) => {
            if (typeof v === "object") return `${space}${k}:\n${toYaml(v, indent + 1)}`;
            return `${space}${k}: ${v}`;
          }).join("\n");
        }
        return String(o);
      };
      setYaml(toYaml(obj));
      toast.success("Converted!");
    } catch (e) {
      toast.error("Invalid JSON");
    }
  };

  return (
    <>
      <Helmet><title>JSON to YAML Converter</title></Helmet>
      <ToolLayout title="JSON to YAML Converter" description="Convert JSON to YAML format" category="Developer Tools" categoryPath="/category/developer">
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div><Label>JSON</Label><Textarea value={json} onChange={(e) => setJson(e.target.value)} className="min-h-[300px] font-mono" placeholder='{"name": "John", "age": 30}' /></div>
            <div><Label>YAML</Label><Textarea value={yaml} readOnly className="min-h-[300px] font-mono" /></div>
          </div>
          <div className="flex gap-2">
            <Button onClick={convert}>Convert</Button>
            <Button variant="outline" onClick={() => { navigator.clipboard.writeText(yaml); toast.success("Copied!"); }}><Copy className="h-4 w-4 mr-2" />Copy YAML</Button>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};
export default JsonToYaml;
