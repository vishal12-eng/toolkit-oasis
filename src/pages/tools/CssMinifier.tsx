import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const CssMinifier = () => {
  const [input, setInput] = useState("");

  const minifyCss = (css: string): string => {
    return css
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\s+/g, ' ')
      .replace(/\s*([{}:;,])\s*/g, '$1')
      .replace(/;}/g, '}')
      .trim();
  };

  const output = minifyCss(input);
  const savings = input.length > 0 ? Math.round((1 - output.length / input.length) * 100) : 0;

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>CSS Minifier - Minify CSS Code Online | ToolBox Pro</title>
        <meta name="description" content="Minify CSS code to reduce file size. Remove whitespace, comments, and optimize for production." />
      </Helmet>
      <ToolLayout
        title="CSS Minifier"
        description="Minify CSS code"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["css", "minify", "compress", "optimize"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">CSS Input</Label>
            <Textarea
              id="input"
              placeholder=".class { color: red; }"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={8}
              className="font-mono text-sm"
            />
          </div>
          {input && (
            <div className="p-4 bg-secondary/50 rounded-lg text-sm">
              Original: {input.length} chars → Minified: {output.length} chars
              <span className="text-primary ml-2">({savings}% smaller)</span>
            </div>
          )}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Minified CSS</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />Copy
              </Button>
            </div>
            <Textarea value={output} readOnly rows={6} className="font-mono text-sm bg-secondary" />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default CssMinifier;
