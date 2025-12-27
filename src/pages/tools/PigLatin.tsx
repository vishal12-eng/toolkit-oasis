import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const PigLatin = () => {
  const [input, setInput] = useState("");

  const toPigLatin = (text: string): string => {
    const vowels = ["a", "e", "i", "o", "u"];
    
    return text.split(" ").map(word => {
      if (!word) return word;
      
      const lowerWord = word.toLowerCase();
      const firstChar = lowerWord[0];
      
      if (vowels.includes(firstChar)) {
        return word + "way";
      }
      
      let consonantCluster = "";
      let i = 0;
      while (i < lowerWord.length && !vowels.includes(lowerWord[i])) {
        consonantCluster += lowerWord[i];
        i++;
      }
      
      const rest = word.slice(consonantCluster.length);
      return rest + consonantCluster + "ay";
    }).join(" ");
  };

  const output = toPigLatin(input);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Pig Latin Converter - Convert Text to Pig Latin | ToolBox Pro</title>
        <meta name="description" content="Convert text to Pig Latin instantly. Free online Pig Latin converter tool." />
      </Helmet>
      <ToolLayout
        title="Pig Latin Converter"
        description="Convert text to Pig Latin"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["pig", "latin", "fun", "convert"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Input Text</Label>
            <Textarea
              id="input"
              placeholder="Enter text to convert to Pig Latin..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={4}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Pig Latin Output</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={4}
              className="font-mono bg-secondary"
              placeholder="Pig Latin will appear here..."
            />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default PigLatin;
