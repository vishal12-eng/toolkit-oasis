import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy, RotateCcw } from "lucide-react";

const TextReverser = () => {
  const [input, setInput] = useState("");
  const [reverseMode, setReverseMode] = useState<"characters" | "words" | "lines">("characters");

  const reverseText = () => {
    if (!input) return "";
    switch (reverseMode) {
      case "characters":
        return input.split("").reverse().join("");
      case "words":
        return input.split(" ").reverse().join(" ");
      case "lines":
        return input.split("\n").reverse().join("\n");
      default:
        return input;
    }
  };

  const output = reverseText();

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Text Reverser - Reverse Text Online Free | ToolBox Pro</title>
        <meta name="description" content="Reverse text characters, words, or lines instantly. Free online text reverser tool with multiple reverse modes." />
        <meta name="keywords" content="text reverser, reverse text, backwards text, flip text, mirror text" />
      </Helmet>
      <ToolLayout
        title="Text Reverser"
        description="Reverse text characters, words, or lines instantly"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["reverse", "text", "backwards", "flip"]}
      >
        <div className="space-y-6">
          <div>
            <Label className="mb-2 block">Reverse Mode</Label>
            <div className="flex gap-2 flex-wrap">
              {(["characters", "words", "lines"] as const).map((mode) => (
                <Button
                  key={mode}
                  variant={reverseMode === mode ? "default" : "secondary"}
                  onClick={() => setReverseMode(mode)}
                  className="capitalize"
                >
                  {mode}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="input" className="mb-2 block">Input Text</Label>
            <Textarea
              id="input"
              placeholder="Enter text to reverse..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={6}
              className="font-mono"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Reversed Text</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={6}
              className="font-mono bg-secondary"
              placeholder="Reversed text will appear here..."
            />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default TextReverser;
