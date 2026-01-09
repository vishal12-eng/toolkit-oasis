import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Helmet } from "react-helmet-async";
import { toast } from "sonner";
import { Copy, Check } from "lucide-react";

const Base64Encode = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const encode = () => {
    if (!input.trim()) {
      toast.error("Please enter text to encode");
      return;
    }
    try {
      const encoded = btoa(unescape(encodeURIComponent(input)));
      setOutput(encoded);
      toast.success("Text encoded to Base64!");
    } catch (e) {
      toast.error("Failed to encode text");
    }
  };

  const handleCopy = async () => {
    if (!output) {
      toast.error("Nothing to copy");
      return;
    }
    await navigator.clipboard.writeText(output);
    setCopied(true);
    toast.success("Copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Helmet>
        <title>Base64 Encoder - Encode Text to Base64 Online | Toolnix</title>
        <meta name="description" content="Free online Base64 encoder. Convert text to Base64 encoding instantly. Supports UTF-8 characters." />
        <meta name="keywords" content="base64 encoder, text to base64, encode base64, base64 converter" />
      </Helmet>
      <ToolLayout
        title="Base64 Encoder"
        description="Encode text to Base64 format"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["base64", "encode", "convert"]}
      >
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Input Text</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter text to encode..."
              className="input-field min-h-[150px] resize-y"
            />
          </div>

          <button onClick={encode} className="btn-primary">
            Encode to Base64
          </button>

          {output && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">Base64 Output</label>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
              <textarea
                value={output}
                readOnly
                className="input-field min-h-[150px] font-mono text-sm"
              />
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default Base64Encode;
