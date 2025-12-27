import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy, Sparkles } from "lucide-react";

const JsBeautifier = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const beautifyJs = () => {
    try {
      let js = input;
      let indentLevel = 0;
      const indent = "  ";
      let result = "";
      let inString = false;
      let stringChar = "";
      
      for (let i = 0; i < js.length; i++) {
        const char = js[i];
        const nextChar = js[i + 1];
        
        if ((char === '"' || char === "'" || char === "`") && js[i - 1] !== "\\") {
          if (!inString) {
            inString = true;
            stringChar = char;
          } else if (char === stringChar) {
            inString = false;
          }
        }
        
        if (inString) {
          result += char;
          continue;
        }
        
        if (char === "{" || char === "[") {
          result += char + "\n" + indent.repeat(++indentLevel);
        } else if (char === "}" || char === "]") {
          result += "\n" + indent.repeat(--indentLevel) + char;
        } else if (char === ";") {
          result += char + "\n" + indent.repeat(indentLevel);
        } else if (char === ",") {
          result += char + "\n" + indent.repeat(indentLevel);
        } else {
          result += char;
        }
      }
      
      setOutput(result.trim());
      toast.success("JavaScript beautified!");
    } catch {
      toast.error("Error beautifying JavaScript");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>JavaScript Beautifier - Format JS Code Online | ToolBox Pro</title>
        <meta name="description" content="Format and beautify JavaScript code instantly. Free online JS beautifier tool." />
      </Helmet>
      <ToolLayout
        title="JavaScript Beautifier"
        description="Format and beautify JavaScript code"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["javascript", "beautify", "format", "pretty"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Minified JavaScript</Label>
            <Textarea
              id="input"
              placeholder="Paste your minified JavaScript here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={8}
              className="font-mono text-sm"
            />
          </div>

          <Button onClick={beautifyJs} className="w-full">
            <Sparkles className="w-4 h-4 mr-2" />
            Beautify JavaScript
          </Button>

          {output && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Beautified JavaScript</Label>
                <Button variant="ghost" size="sm" onClick={handleCopy}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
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

export default JsBeautifier;
