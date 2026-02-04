import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, WrapText } from "lucide-react";
import { toast } from "sonner";

const TextWrapper = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [lineWidth, setLineWidth] = useState(80);

  const wrapText = () => {
    if (!input.trim()) {
      toast.error("Please enter text to wrap");
      return;
    }

    const words = input.split(/\s+/);
    const lines: string[] = [];
    let currentLine = "";

    words.forEach(word => {
      if ((currentLine + " " + word).trim().length <= lineWidth) {
        currentLine = currentLine ? currentLine + " " + word : word;
      } else {
        if (currentLine) lines.push(currentLine);
        currentLine = word;
      }
    });
    if (currentLine) lines.push(currentLine);

    setOutput(lines.join("\n"));
    toast.success("Text wrapped successfully!");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <ToolLayout
      title="Text Wrapper"
      description="Wrap long text at a specified line width for better readability"
      category="Text Tools"
      categoryPath="/category/text"
      keywords={["text wrapper", "line wrap", "word wrap", "text formatting"]}
      faqs={[
        { question: "What is text wrapping?", answer: "Text wrapping breaks long lines of text at a specified character limit while keeping words intact." },
        { question: "What's a good line width?", answer: "For code, 80-120 characters. For prose, 60-80 characters is ideal for readability." },
        { question: "Does it break words?", answer: "No, this tool wraps at word boundaries, never breaking words in the middle." }
      ]}
      howItWorks={[
        { step: 1, title: "Enter Text", description: "Paste your long text into the input field" },
        { step: 2, title: "Set Width", description: "Choose maximum characters per line (default 80)" },
        { step: 3, title: "Wrap & Copy", description: "Click wrap and copy the formatted result" }
      ]}
    >
      <div className="space-y-6">
        <div>
          <Label>Input Text</Label>
          <Textarea
            placeholder="Enter text to wrap..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="min-h-[150px] mt-2"
          />
        </div>

        <div className="flex items-center gap-4">
          <div>
            <Label>Line Width (characters)</Label>
            <Input
              type="number"
              value={lineWidth}
              onChange={(e) => setLineWidth(parseInt(e.target.value) || 80)}
              className="w-32 mt-2"
              min={20}
              max={200}
            />
          </div>
          <Button onClick={wrapText} className="mt-6">
            <WrapText className="w-4 h-4 mr-2" />
            Wrap Text
          </Button>
        </div>

        {output && (
          <div>
            <div className="flex justify-between items-center mb-2">
              <Label>Wrapped Text</Label>
              <Button variant="outline" size="sm" onClick={copyToClipboard}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea value={output} readOnly className="min-h-[150px] font-mono" />
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default TextWrapper;
