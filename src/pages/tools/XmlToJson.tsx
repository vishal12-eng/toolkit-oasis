import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";

const XmlToJson = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const xmlToJson = (xml: string): any => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xml, "text/xml");
    
    const parseNode = (node: Element): any => {
      const obj: any = {};
      
      // Handle attributes
      if (node.attributes.length > 0) {
        obj["@attributes"] = {};
        for (let i = 0; i < node.attributes.length; i++) {
          const attr = node.attributes[i];
          obj["@attributes"][attr.name] = attr.value;
        }
      }
      
      // Handle children
      for (let i = 0; i < node.childNodes.length; i++) {
        const child = node.childNodes[i];
        
        if (child.nodeType === Node.TEXT_NODE) {
          const text = child.textContent?.trim();
          if (text) {
            if (Object.keys(obj).length === 0) return text;
            obj["#text"] = text;
          }
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          const childObj = parseNode(child as Element);
          const childName = child.nodeName;
          
          if (obj[childName]) {
            if (!Array.isArray(obj[childName])) {
              obj[childName] = [obj[childName]];
            }
            obj[childName].push(childObj);
          } else {
            obj[childName] = childObj;
          }
        }
      }
      
      return Object.keys(obj).length === 0 ? "" : obj;
    };
    
    const root = doc.documentElement;
    return { [root.nodeName]: parseNode(root) };
  };

  const convert = () => {
    try {
      const result = xmlToJson(input);
      setOutput(JSON.stringify(result, null, 2));
      toast.success("XML converted to JSON!");
    } catch {
      toast.error("Invalid XML format");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>XML to JSON Converter | ToolBox Pro</title>
        <meta name="description" content="Convert XML to JSON format instantly. Free online XML to JSON converter." />
      </Helmet>
      <ToolLayout
        title="XML to JSON Converter"
        description="Convert XML to JSON format"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["xml", "json", "convert", "data"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">XML Input</Label>
            <Textarea
              id="input"
              placeholder="Paste your XML here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={10}
              className="font-mono text-sm"
            />
          </div>

          <Button onClick={convert} className="w-full">
            <RefreshCw className="w-4 h-4 mr-2" />
            Convert to JSON
          </Button>

          {output && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>JSON Output</Label>
                <Button variant="ghost" size="sm" onClick={handleCopy}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
              </div>
              <Textarea
                value={output}
                readOnly
                rows={10}
                className="font-mono text-sm bg-secondary"
              />
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default XmlToJson;
