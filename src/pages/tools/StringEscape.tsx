import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const StringEscape = () => {
  const [input, setInput] = useState("");
  const [escaped, setEscaped] = useState("");
  const [unescaped, setUnescaped] = useState("");

  const escapeString = () => {
    const result = input
      .replace(/\\/g, "\\\\")
      .replace(/"/g, '\\"')
      .replace(/'/g, "\\'")
      .replace(/\n/g, "\\n")
      .replace(/\r/g, "\\r")
      .replace(/\t/g, "\\t");
    setEscaped(result);
    toast.success("String escaped!");
  };

  const unescapeString = () => {
    const result = input
      .replace(/\\n/g, "\n")
      .replace(/\\r/g, "\r")
      .replace(/\\t/g, "\t")
      .replace(/\\'/g, "'")
      .replace(/\\"/g, '"')
      .replace(/\\\\/g, "\\");
    setUnescaped(result);
    toast.success("String unescaped!");
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>String Escape/Unescape Tool | ToolBox Pro</title>
        <meta name="description" content="Escape and unescape strings for programming. Free online string escape tool." />
      </Helmet>
      <ToolLayout
        title="String Escape/Unescape"
        description="Escape and unescape strings"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["string", "escape", "unescape", "encode"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Input String</Label>
            <Textarea
              id="input"
              placeholder="Enter your string here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={6}
              className="font-mono text-sm"
            />
          </div>

          <div className="flex gap-2">
            <Button onClick={escapeString} className="flex-1">Escape</Button>
            <Button onClick={unescapeString} variant="secondary" className="flex-1">Unescape</Button>
          </div>

          {escaped && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Escaped String</Label>
                <Button variant="ghost" size="sm" onClick={() => handleCopy(escaped)}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
              </div>
              <Textarea
                value={escaped}
                readOnly
                rows={4}
                className="font-mono text-sm bg-secondary"
              />
            </div>
          )}

          {unescaped && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Unescaped String</Label>
                <Button variant="ghost" size="sm" onClick={() => handleCopy(unescaped)}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
              </div>
              <Textarea
                value={unescaped}
                readOnly
                rows={4}
                className="font-mono text-sm bg-secondary"
              />
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default StringEscape;
