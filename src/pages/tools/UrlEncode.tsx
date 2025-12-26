import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const UrlEncode = () => {
  const [input, setInput] = useState("");

  const output = encodeURIComponent(input);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>URL Encoder - Encode URLs Online Free | ToolBox Pro</title>
        <meta name="description" content="Encode URLs for safe web transmission. Convert special characters to percent-encoded format." />
      </Helmet>
      <ToolLayout
        title="URL Encoder"
        description="Encode URLs for web use"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["url", "encode", "percent", "web"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Input Text</Label>
            <Textarea
              id="input"
              placeholder="Enter text to URL encode..."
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

export default UrlEncode;
