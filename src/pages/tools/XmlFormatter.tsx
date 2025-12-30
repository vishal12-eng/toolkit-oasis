import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy, Wand2, Minimize2 } from "lucide-react";

const XmlFormatter = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const formatXml = (xml: string, indent: number = 2): string => {
    let formatted = "";
    let indentLevel = 0;
    const lines = xml
      .replace(/>\s*</g, ">\n<")
      .split("\n");

    lines.forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed) return;

      // Decrease indent for closing tags
      if (trimmed.startsWith("</")) {
        indentLevel = Math.max(0, indentLevel - 1);
      }

      formatted += " ".repeat(indentLevel * indent) + trimmed + "\n";

      // Increase indent for opening tags (not self-closing or closing)
      if (
        trimmed.startsWith("<") &&
        !trimmed.startsWith("</") &&
        !trimmed.endsWith("/>") &&
        !trimmed.startsWith("<?") &&
        !trimmed.startsWith("<!") &&
        !/<\/[^>]+>$/.test(trimmed) // Not inline closing
      ) {
        indentLevel++;
      }
    });

    return formatted.trim();
  };

  const minifyXml = (xml: string): string => {
    return xml.replace(/>\s+</g, "><").trim();
  };

  const handleFormat = () => {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(input, "application/xml");
      const errors = doc.getElementsByTagName("parsererror");
      
      if (errors.length > 0) {
        toast.error("Invalid XML");
        return;
      }

      setOutput(formatXml(input));
      toast.success("XML formatted!");
    } catch {
      toast.error("Failed to format XML");
    }
  };

  const handleMinify = () => {
    try {
      setOutput(minifyXml(input));
      toast.success("XML minified!");
    } catch {
      toast.error("Failed to minify XML");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>XML Formatter & Beautifier | ToolBox Pro</title>
        <meta name="description" content="Format and beautify XML code. Make XML readable with proper indentation or minify for production." />
      </Helmet>
      <ToolLayout
        title="XML Formatter"
        description="Format and beautify XML code"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["xml", "format", "validate", "pretty"]}
      >
        <div className="space-y-6">
          <div>
            <Label className="mb-2 block">Input XML</Label>
            <Textarea
              placeholder="Paste your XML here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={8}
              className="font-mono text-sm"
            />
          </div>

          <div className="flex gap-2">
            <Button onClick={handleFormat} className="flex-1">
              <Wand2 className="h-4 w-4 mr-2" />Format
            </Button>
            <Button onClick={handleMinify} variant="outline" className="flex-1">
              <Minimize2 className="h-4 w-4 mr-2" />Minify
            </Button>
          </div>

          {output && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Output</Label>
                <Button variant="ghost" size="sm" onClick={handleCopy}>
                  <Copy className="h-4 w-4 mr-2" />Copy
                </Button>
              </div>
              <Textarea
                value={output}
                readOnly
                rows={12}
                className="font-mono text-sm bg-secondary"
              />
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default XmlFormatter;
