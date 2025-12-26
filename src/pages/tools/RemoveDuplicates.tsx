import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const RemoveDuplicates = () => {
  const [input, setInput] = useState("");
  const [caseSensitive, setCaseSensitive] = useState(true);
  const [trimLines, setTrimLines] = useState(true);

  const removeDuplicates = (): string => {
    if (!input) return "";
    let lines = input.split("\n");
    if (trimLines) lines = lines.map(l => l.trim());
    
    const seen = new Set<string>();
    const unique: string[] = [];
    
    for (const line of lines) {
      const key = caseSensitive ? line : line.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(line);
      }
    }
    
    return unique.join("\n");
  };

  const output = removeDuplicates();
  const originalCount = input.split("\n").filter(l => l.trim()).length;
  const uniqueCount = output.split("\n").filter(l => l.trim()).length;
  const removedCount = originalCount - uniqueCount;

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Remove Duplicate Lines - Free Online Tool | ToolBox Pro</title>
        <meta name="description" content="Remove duplicate lines from text instantly. Free online tool with case-sensitive options." />
        <meta name="keywords" content="remove duplicates, unique lines, dedupe text, remove repeated lines" />
      </Helmet>
      <ToolLayout
        title="Remove Duplicate Lines"
        description="Remove duplicate lines from text"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["duplicate", "remove", "lines", "unique"]}
      >
        <div className="space-y-6">
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <Switch checked={caseSensitive} onCheckedChange={setCaseSensitive} id="case" />
              <Label htmlFor="case">Case Sensitive</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={trimLines} onCheckedChange={setTrimLines} id="trim" />
              <Label htmlFor="trim">Trim Whitespace</Label>
            </div>
          </div>

          <div>
            <Label htmlFor="input" className="mb-2 block">Input Text (one item per line)</Label>
            <Textarea
              id="input"
              placeholder="Enter text with one item per line..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={8}
              className="font-mono"
            />
          </div>

          <div className="p-4 bg-secondary/50 rounded-lg">
            <p className="text-sm">
              <span className="font-medium">{originalCount}</span> original lines → 
              <span className="font-medium text-primary ml-1">{uniqueCount}</span> unique lines
              {removedCount > 0 && (
                <span className="text-destructive ml-2">({removedCount} duplicates removed)</span>
              )}
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Unique Lines</Label>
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
              placeholder="Unique lines will appear here..."
            />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default RemoveDuplicates;
