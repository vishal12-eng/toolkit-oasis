import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const BinaryToText = () => {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const binaryToText = (binary: string): string => {
    try {
      setError("");
      const cleaned = binary.replace(/[^01\s]/g, "").trim();
      if (!cleaned) return "";
      
      const bytes = cleaned.split(/\s+/);
      return bytes
        .map((byte) => {
          if (byte.length !== 8) {
            throw new Error("Invalid binary format");
          }
          return String.fromCharCode(parseInt(byte, 2));
        })
        .join("");
    } catch {
      setError("Invalid binary input. Use 8-bit binary separated by spaces.");
      return "";
    }
  };

  const output = binaryToText(input);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Binary to Text Converter - Decode Binary to Text | ToolBox Pro</title>
        <meta name="description" content="Convert binary code to text instantly. Free online binary to text decoder tool." />
        <meta name="keywords" content="binary to text, decode binary, binary converter, binary decoder" />
      </Helmet>
      <ToolLayout
        title="Binary to Text"
        description="Convert binary code to text"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["binary", "text", "decode", "convert"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Binary Input (8-bit, space separated)</Label>
            <Textarea
              id="input"
              placeholder="01001000 01100101 01101100 01101100 01101111"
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

export default BinaryToText;
