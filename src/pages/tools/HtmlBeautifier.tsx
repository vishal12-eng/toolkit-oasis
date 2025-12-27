import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy, Sparkles } from "lucide-react";

const HtmlBeautifier = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const beautifyHtml = () => {
    try {
      let html = input;
      const indent = "  ";
      let result = "";
      let indentLevel = 0;
      
      // Split by tags
      const tokens = html.match(/<[^>]+>|[^<]+/g) || [];
      
      tokens.forEach(token => {
        token = token.trim();
        if (!token) return;
        
        if (token.startsWith("</")) {
          // Closing tag
          indentLevel = Math.max(0, indentLevel - 1);
          result += indent.repeat(indentLevel) + token + "\n";
        } else if (token.startsWith("<") && !token.startsWith("<!") && !token.endsWith("/>")) {
          // Opening tag
          result += indent.repeat(indentLevel) + token + "\n";
          if (!token.match(/<(br|hr|img|input|meta|link|area|base|col|embed|param|source|track|wbr)/i)) {
            indentLevel++;
          }
        } else if (token.startsWith("<")) {
          // Self-closing or special tag
          result += indent.repeat(indentLevel) + token + "\n";
        } else {
          // Text content
          result += indent.repeat(indentLevel) + token + "\n";
        }
      });
      
      setOutput(result.trim());
      toast.success("HTML beautified!");
    } catch {
      toast.error("Error beautifying HTML");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>HTML Beautifier - Format HTML Code Online | ToolBox Pro</title>
        <meta name="description" content="Format and beautify HTML code instantly. Free online HTML beautifier tool." />
      </Helmet>
      <ToolLayout
        title="HTML Beautifier"
        description="Format and beautify HTML code"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["html", "beautify", "format", "pretty"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Minified HTML</Label>
            <Textarea
              id="input"
              placeholder="Paste your minified HTML here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={8}
              className="font-mono text-sm"
            />
          </div>

          <Button onClick={beautifyHtml} className="w-full">
            <Sparkles className="w-4 h-4 mr-2" />
            Beautify HTML
          </Button>

          {output && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Beautified HTML</Label>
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

export default HtmlBeautifier;
