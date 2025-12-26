import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const AddLineNumbers = () => {
  const [input, setInput] = useState("");
  const [startNumber, setStartNumber] = useState(1);
  const [separator, setSeparator] = useState(". ");

  const addLineNumbers = (): string => {
    if (!input) return "";
    return input
      .split("\n")
      .map((line, index) => `${startNumber + index}${separator}${line}`)
      .join("\n");
  };

  const output = addLineNumbers();

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Add Line Numbers Online - Free Line Numbering Tool | ToolBox Pro</title>
        <meta name="description" content="Add line numbers to text quickly. Customize starting number and separator. Free online line numbering tool." />
        <meta name="keywords" content="add line numbers, number lines, line numbering, text line numbers" />
      </Helmet>
      <ToolLayout
        title="Add Line Numbers"
        description="Add line numbers to text"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["line", "numbers", "add", "text"]}
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="start" className="mb-2 block">Start Number</Label>
              <Input
                id="start"
                type="number"
                value={startNumber}
                onChange={(e) => setStartNumber(parseInt(e.target.value) || 1)}
                min={0}
              />
            </div>
            <div>
              <Label htmlFor="separator" className="mb-2 block">Separator</Label>
              <Input
                id="separator"
                value={separator}
                onChange={(e) => setSeparator(e.target.value)}
                placeholder=". "
              />
            </div>
          </div>

          <div>
            <Label htmlFor="input" className="mb-2 block">Input Text</Label>
            <Textarea
              id="input"
              placeholder="Enter text to add line numbers..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={8}
              className="font-mono"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Numbered Text</Label>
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
              placeholder="Numbered text will appear here..."
            />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default AddLineNumbers;
