import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Copy, Eraser, ArrowRight } from "lucide-react";
import { toast } from "sonner";

const WhitespaceCleaner = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [options, setOptions] = useState({
    trimLines: true,
    removeBlankLines: false,
    collapseSpaces: true,
    removeLeadingSpaces: false,
    removeTrailingSpaces: true,
    normalizeLineBreaks: true
  });

  const cleanWhitespace = () => {
    let result = input;

    if (options.normalizeLineBreaks) {
      result = result.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    }

    if (options.trimLines) {
      result = result.split("\n").map(line => line.trim()).join("\n");
    } else {
      if (options.removeLeadingSpaces) {
        result = result.split("\n").map(line => line.replace(/^\s+/, "")).join("\n");
      }
      if (options.removeTrailingSpaces) {
        result = result.split("\n").map(line => line.replace(/\s+$/, "")).join("\n");
      }
    }

    if (options.collapseSpaces) {
      result = result.replace(/[^\S\n]+/g, " ");
    }

    if (options.removeBlankLines) {
      result = result.split("\n").filter(line => line.trim() !== "").join("\n");
    }

    setOutput(result);
    toast.success("Whitespace cleaned successfully!");
  };

  const copyOutput = () => {
    navigator.clipboard.writeText(output);
    toast.success("Cleaned text copied to clipboard!");
  };

  const getStats = () => {
    const originalSpaces = (input.match(/\s/g) || []).length;
    const cleanedSpaces = (output.match(/\s/g) || []).length;
    const removed = originalSpaces - cleanedSpaces;
    return { originalSpaces, cleanedSpaces, removed };
  };

  const stats = output ? getStats() : null;

  const faqItems = [
    {
      question: "What is a whitespace cleaner?",
      answer: "A whitespace cleaner removes or normalizes unnecessary spaces, tabs, and line breaks in text to make it cleaner and more consistent."
    },
    {
      question: "When should I clean whitespace?",
      answer: "Use it when copying text from PDFs, emails, or websites that have irregular spacing, or when preparing code and data for processing."
    },
    {
      question: "What types of whitespace are cleaned?",
      answer: "This tool can clean spaces, tabs, multiple blank lines, leading/trailing spaces on lines, and normalize different line break formats."
    }
  ];

  const howItWorks = [
    { step: 1, title: "Paste text", description: "Paste your text with messy whitespace" },
    { step: 2, title: "Select options", description: "Select the cleaning options you want to apply" },
    { step: 3, title: "Clean", description: "Click 'Clean Whitespace' to process" },
    { step: 4, title: "Copy", description: "Copy the cleaned result" }
  ];

  return (
    <ToolLayout
      title="Whitespace Cleaner"
      description="Remove extra spaces, blank lines, and normalize whitespace in text"
      category="text"
      categoryPath="/category/text"
      keywords={["whitespace cleaner", "remove spaces", "trim text", "clean text", "normalize whitespace"]}
      faqs={faqItems}
      howItWorks={howItWorks}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="input">Input Text</Label>
            <Textarea
              id="input"
              placeholder="Paste text with messy whitespace..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="min-h-[200px] font-mono bg-background/50 border-border/50"
            />
          </div>
          <div className="space-y-2">
            <Label>Cleaned Output</Label>
            <Textarea
              readOnly
              value={output}
              className="min-h-[200px] font-mono bg-background/50 border-border/50"
              placeholder="Cleaned text will appear here..."
            />
          </div>
        </div>

        <div className="p-4 rounded-lg bg-card border border-border/50 space-y-3">
          <Label className="text-base font-semibold">Cleaning Options</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="trimLines"
                checked={options.trimLines}
                onCheckedChange={(checked) => setOptions(p => ({ ...p, trimLines: !!checked }))}
              />
              <label htmlFor="trimLines" className="text-sm cursor-pointer">
                Trim lines (remove leading/trailing spaces)
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="collapseSpaces"
                checked={options.collapseSpaces}
                onCheckedChange={(checked) => setOptions(p => ({ ...p, collapseSpaces: !!checked }))}
              />
              <label htmlFor="collapseSpaces" className="text-sm cursor-pointer">
                Collapse multiple spaces to one
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="removeBlankLines"
                checked={options.removeBlankLines}
                onCheckedChange={(checked) => setOptions(p => ({ ...p, removeBlankLines: !!checked }))}
              />
              <label htmlFor="removeBlankLines" className="text-sm cursor-pointer">
                Remove blank lines
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="normalizeLineBreaks"
                checked={options.normalizeLineBreaks}
                onCheckedChange={(checked) => setOptions(p => ({ ...p, normalizeLineBreaks: !!checked }))}
              />
              <label htmlFor="normalizeLineBreaks" className="text-sm cursor-pointer">
                Normalize line breaks (CRLF → LF)
              </label>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button onClick={cleanWhitespace} className="flex-1">
            <Eraser className="mr-2 h-4 w-4" />
            Clean Whitespace
          </Button>
          <Button variant="outline" onClick={copyOutput} disabled={!output}>
            <Copy className="mr-2 h-4 w-4" />
            Copy
          </Button>
        </div>

        {stats && (
          <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
            <div className="flex items-center gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Original: </span>
                <span className="font-bold">{stats.originalSpaces} whitespace chars</span>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <div>
                <span className="text-muted-foreground">Cleaned: </span>
                <span className="font-bold">{stats.cleanedSpaces} whitespace chars</span>
              </div>
              <div className="text-primary font-bold">
                (-{stats.removed} removed)
              </div>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default WhitespaceCleaner;
