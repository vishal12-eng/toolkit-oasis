import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const HtmlDecode = () => {
  const [input, setInput] = useState("");

  const decodeHtml = (text: string): string => {
    const doc = new DOMParser().parseFromString(text, 'text/html');
    return doc.documentElement.textContent || "";
  };

  const output = decodeHtml(input);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>HTML Entity Decoder - Decode HTML Entities | ToolBox Pro</title>
        <meta name="description" content="Decode HTML entities back to characters. Convert &amp;, &lt;, &gt; to their original symbols." />
      </Helmet>
      <ToolLayout
        title="HTML Entity Decoder"
        description="Decode HTML entities to characters"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["html", "entity", "decode", "unescape"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Encoded Input</Label>
            <Textarea
              id="input"
              placeholder="&lt;p&gt;Enter encoded HTML...&lt;/p&gt;"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={4}
              className="font-mono"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Decoded Output</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />Copy
              </Button>
            </div>
            <Textarea value={output} readOnly rows={4} className="bg-secondary" />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default HtmlDecode;
