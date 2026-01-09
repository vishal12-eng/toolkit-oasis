import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Helmet } from "react-helmet-async";
import { toast } from "sonner";
import { Copy, Check } from "lucide-react";

const Base64Decode = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const decode = () => {
    if (!input.trim()) {
      toast.error("Please enter Base64 to decode");
      return;
    }
    try {
      const decoded = decodeURIComponent(escape(atob(input.trim())));
      setOutput(decoded);
      toast.success("Base64 decoded!");
    } catch (e) {
      toast.error("Invalid Base64 input");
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
        <title>Base64 Decoder - Decode Base64 to Text Online | Toolnix</title>
        <meta name="description" content="Free online Base64 decoder. Convert Base64 encoding back to readable text instantly." />
        <meta name="keywords" content="base64 decoder, decode base64, base64 to text, base64 converter" />
      </Helmet>
      <ToolLayout
        title="Base64 Decoder"
        description="Decode Base64 format to text"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["base64", "decode", "convert"]}
      >
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Base64 Input</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter Base64 to decode..."
              className="input-field min-h-[150px] resize-y font-mono text-sm"
            />
          </div>

          <button onClick={decode} className="btn-primary">
            Decode Base64
          </button>

          {output && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">Decoded Text</label>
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
                className="input-field min-h-[150px]"
              />
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default Base64Decode;
