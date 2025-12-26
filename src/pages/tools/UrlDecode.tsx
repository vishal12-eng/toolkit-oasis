import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const UrlDecode = () => {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const decode = () => {
    try {
      setError("");
      return decodeURIComponent(input);
    } catch {
      setError("Invalid URL-encoded string");
      return "";
    }
  };

  const output = decode();

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>URL Decoder - Decode URLs Online Free | ToolBox Pro</title>
        <meta name="description" content="Decode URL-encoded strings instantly. Convert percent-encoded characters back to readable text." />
      </Helmet>
      <ToolLayout
        title="URL Decoder"
        description="Decode URL-encoded strings"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["url", "decode", "percent", "web"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Encoded Input</Label>
            <Textarea
              id="input"
              placeholder="Enter URL-encoded text to decode..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={4}
              className="font-mono"
            />
            {error && <p className="text-destructive text-sm mt-2">{error}</p>}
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

export default UrlDecode;
