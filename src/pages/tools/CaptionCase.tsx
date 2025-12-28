import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";
import { toast } from "sonner";

const CaptionCase = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const convertToCaptionCase = (text: string): string => {
    const smallWords = ['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'nor', 'of', 'on', 'or', 'so', 'the', 'to', 'up', 'yet'];
    
    return text.toLowerCase().split(' ').map((word, index) => {
      if (index === 0 || !smallWords.includes(word)) {
        return word.charAt(0).toUpperCase() + word.slice(1);
      }
      return word;
    }).join(' ');
  };

  const handleConvert = () => {
    setOutput(convertToCaptionCase(input));
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <ToolLayout
      title="Caption Case Converter"
      description="Convert text to caption case for social media posts and headlines"
      category="Social Media Tools"
      categoryPath="/category/social"
      keywords={["caption", "case", "convert", "title", "social media"]}
    >
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Input Text</label>
          <Textarea
            placeholder="Enter your text here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={5}
            className="bg-secondary"
          />
        </div>
        
        <Button onClick={handleConvert} className="w-full">
          Convert to Caption Case
        </Button>

        {output && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium">Result</label>
              <Button size="sm" variant="ghost" onClick={copyToClipboard}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={5}
              className="bg-secondary"
            />
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default CaptionCase;
