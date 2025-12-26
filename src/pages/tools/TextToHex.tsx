import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const TextToHex = () => {
  const [input, setInput] = useState("");

  const textToHex = (text: string): string => {
    return text
      .split("")
      .map((char) => char.charCodeAt(0).toString(16).padStart(2, "0"))
      .join(" ");
  };

  const output = textToHex(input);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Text to Hex Converter - Convert Text to Hexadecimal | ToolBox Pro</title>
        <meta name="description" content="Convert text to hexadecimal code instantly. Free online text to hex converter." />
        <meta name="keywords" content="text to hex, hexadecimal converter, ascii to hex, encode hex" />
      </Helmet>
      <ToolLayout
        title="Text to Hex"
        description="Convert text to hexadecimal"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["hex", "hexadecimal", "convert", "text"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Input Text</Label>
            <Textarea
              id="input"
              placeholder="Enter text to convert to hex..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={4}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Hexadecimal Output</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={4}
              className="font-mono bg-secondary uppercase"
              placeholder="Hex code will appear here..."
            />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default TextToHex;
