import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const HtmlEncode = () => {
  const [input, setInput] = useState("");

  const encodeHtml = (text: string): string => {
    const entities: Record<string, string> = {
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    };
    return text.replace(/[&<>"']/g, char => entities[char]);
  };

  const output = encodeHtml(input);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>HTML Entity Encoder - Encode HTML Characters | ToolBox Pro</title>
        <meta name="description" content="Encode special characters to HTML entities. Prevent XSS attacks and display HTML safely." />
      </Helmet>
      <ToolLayout
        title="HTML Entity Encoder"
        description="Encode special characters to HTML entities"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["html", "entity", "encode", "escape"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Input Text</Label>
            <Textarea
              id="input"
              placeholder="<p>Enter HTML to encode...</p>"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={4}
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Encoded Output</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />Copy
              </Button>
            </div>
            <Textarea value={output} readOnly rows={4} className="font-mono bg-secondary" />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default HtmlEncode;
