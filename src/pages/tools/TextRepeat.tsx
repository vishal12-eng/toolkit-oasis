import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const TextRepeat = () => {
  const [input, setInput] = useState("");
  const [repeatCount, setRepeatCount] = useState(5);
  const [separator, setSeparator] = useState("\\n");

  const repeatText = (): string => {
    if (!input || repeatCount < 1) return "";
    const actualSeparator = separator
      .replace(/\\n/g, "\n")
      .replace(/\\t/g, "\t");
    return Array(Math.min(repeatCount, 10000)).fill(input).join(actualSeparator);
  };

  const output = repeatText();

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Text Repeater - Repeat Text Multiple Times | ToolBox Pro</title>
        <meta name="description" content="Repeat any text multiple times with custom separators. Free online text repeater tool." />
        <meta name="keywords" content="text repeater, repeat text, multiply text, duplicate text" />
      </Helmet>
      <ToolLayout
        title="Text Repeater"
        description="Repeat text multiple times"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["repeat", "text", "multiply", "copy"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Text to Repeat</Label>
            <Textarea
              id="input"
              placeholder="Enter text to repeat..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="count" className="mb-2 block">Repeat Count</Label>
              <Input
                id="count"
                type="number"
                value={repeatCount}
                onChange={(e) => setRepeatCount(Math.max(1, parseInt(e.target.value) || 1))}
                min={1}
                max={10000}
              />
            </div>
            <div>
              <Label htmlFor="separator" className="mb-2 block">Separator (use \n for newline)</Label>
              <Input
                id="separator"
                value={separator}
                onChange={(e) => setSeparator(e.target.value)}
                placeholder="\n"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Repeated Text</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={8}
              className="font-mono bg-secondary"
              placeholder="Repeated text will appear here..."
            />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default TextRepeat;
