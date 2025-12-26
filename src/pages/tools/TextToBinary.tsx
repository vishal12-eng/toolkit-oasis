import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const TextToBinary = () => {
  const [input, setInput] = useState("");

  const textToBinary = (text: string): string => {
    return text
      .split("")
      .map((char) => char.charCodeAt(0).toString(2).padStart(8, "0"))
      .join(" ");
  };

  const output = textToBinary(input);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Text to Binary Converter - Convert Text to Binary Code | ToolBox Pro</title>
        <meta name="description" content="Convert text to binary code instantly. Free online text to binary converter tool." />
        <meta name="keywords" content="text to binary, binary converter, ascii to binary, encode binary" />
      </Helmet>
      <ToolLayout
        title="Text to Binary"
        description="Convert text to binary code"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["binary", "convert", "text", "code"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Input Text</Label>
            <Textarea
              id="input"
              placeholder="Enter text to convert to binary..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={4}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Binary Output</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={6}
              className="font-mono bg-secondary text-sm"
              placeholder="Binary code will appear here..."
            />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default TextToBinary;
