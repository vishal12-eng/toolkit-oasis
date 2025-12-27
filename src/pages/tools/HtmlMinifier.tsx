import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy, Minimize2 } from "lucide-react";

const HtmlMinifier = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const minifyHtml = () => {
    try {
      let html = input;
      
      // Remove comments
      html = html.replace(/<!--[\s\S]*?-->/g, "");
      
      // Remove whitespace between tags
      html = html.replace(/>\s+</g, "><");
      
      // Remove leading/trailing whitespace
      html = html.replace(/^\s+|\s+$/gm, "");
      
      // Collapse multiple spaces
      html = html.replace(/\s{2,}/g, " ");
      
      // Remove newlines
      html = html.replace(/\n/g, "");
      
      setOutput(html);
      
      const originalSize = input.length;
      const minifiedSize = html.length;
      const savings = ((1 - minifiedSize / originalSize) * 100).toFixed(1);
      
      toast.success(`Minified! Saved ${savings}% (${originalSize - minifiedSize} chars)`);
    } catch {
      toast.error("Error minifying HTML");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>HTML Minifier - Compress HTML Online | ToolBox Pro</title>
        <meta name="description" content="Minify HTML code to reduce file size. Free online HTML minifier tool." />
      </Helmet>
      <ToolLayout
        title="HTML Minifier"
        description="Minify HTML code"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["html", "minify", "compress", "optimize"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">HTML Input</Label>
            <Textarea
              id="input"
              placeholder="Paste your HTML code here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={10}
              className="font-mono text-sm"
            />
          </div>

          <Button onClick={minifyHtml} className="w-full">
            <Minimize2 className="w-4 h-4 mr-2" />
            Minify HTML
          </Button>

          {output && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Minified HTML</Label>
                <Button variant="ghost" size="sm" onClick={handleCopy}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
              </div>
              <Textarea
                value={output}
                readOnly
                rows={6}
                className="font-mono text-sm bg-secondary"
              />
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default HtmlMinifier;
