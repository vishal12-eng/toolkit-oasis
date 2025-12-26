import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const HexToText = () => {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const hexToText = (hex: string): string => {
    try {
      setError("");
      const cleaned = hex.replace(/[^0-9a-fA-F\s]/g, "").trim();
      if (!cleaned) return "";
      
      const bytes = cleaned.split(/\s+/).join("");
      if (bytes.length % 2 !== 0) {
        throw new Error("Invalid hex length");
      }
      
      let result = "";
      for (let i = 0; i < bytes.length; i += 2) {
        result += String.fromCharCode(parseInt(bytes.substr(i, 2), 16));
      }
      return result;
    } catch {
      setError("Invalid hexadecimal input.");
      return "";
    }
  };

  const output = hexToText(input);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Hex to Text Converter - Decode Hexadecimal to Text | ToolBox Pro</title>
        <meta name="description" content="Convert hexadecimal to text instantly. Free online hex to text decoder tool." />
        <meta name="keywords" content="hex to text, decode hex, hexadecimal converter, hex decoder" />
      </Helmet>
      <ToolLayout
        title="Hex to Text"
        description="Convert hexadecimal to text"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["hex", "text", "decode", "convert"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Hexadecimal Input</Label>
            <Textarea
              id="input"
              placeholder="48 65 6c 6c 6f or 48656c6c6f"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={4}
              className="font-mono"
            />
            {error && <p className="text-destructive text-sm mt-2">{error}</p>}
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Text Output</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={4}
              className="bg-secondary"
              placeholder="Decoded text will appear here..."
            />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default HexToText;
