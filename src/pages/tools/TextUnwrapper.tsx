import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Copy, AlignJustify } from "lucide-react";
import { toast } from "sonner";

const TextUnwrapper = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const unwrapText = () => {
    if (!input.trim()) {
      toast.error("Please enter text to unwrap");
      return;
    }

    const paragraphs = input.split(/\n\s*\n/);
    const unwrapped = paragraphs.map(p => p.replace(/\n/g, " ").replace(/\s+/g, " ").trim()).join("\n\n");
    setOutput(unwrapped);
    toast.success("Text unwrapped successfully!");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <ToolLayout
      title="Text Unwrapper"
      description="Remove line breaks and join wrapped text into continuous paragraphs"
      category="Text Tools"
      categoryPath="/category/text"
      keywords={["text unwrapper", "remove line breaks", "join lines", "unwrap text"]}
      faqs={[
        { question: "What does unwrapping do?", answer: "It removes unnecessary line breaks and joins text into continuous paragraphs." },
        { question: "Are paragraphs preserved?", answer: "Yes, double line breaks (paragraph separators) are preserved." }
      ]}
      howItWorks={[
        { step: 1, title: "Paste Wrapped Text", description: "Enter text with line breaks" },
        { step: 2, title: "Click Unwrap", description: "Process the text to remove breaks" },
        { step: 3, title: "Copy Result", description: "Copy the continuous text" }
      ]}
    >
      <div className="space-y-6">
        <div>
          <Label>Input Text (with line breaks)</Label>
          <Textarea
            placeholder="Paste wrapped text here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="min-h-[150px] mt-2"
          />
        </div>

        <Button onClick={unwrapText}>
          <AlignJustify className="w-4 h-4 mr-2" />
          Unwrap Text
        </Button>

        {output && (
          <div>
            <div className="flex justify-between items-center mb-2">
              <Label>Unwrapped Text</Label>
              <Button variant="outline" size="sm" onClick={copyToClipboard}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea value={output} readOnly className="min-h-[150px]" />
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default TextUnwrapper;
