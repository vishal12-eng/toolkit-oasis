import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Copy, ArrowRightLeft } from "lucide-react";
import { toast } from "sonner";

const TextToAscii = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");

  const convert = () => {
    if (!input.trim()) {
      toast.error("Please enter text to convert");
      return;
    }

    try {
      if (mode === "encode") {
        const ascii = input.split("").map(char => char.charCodeAt(0)).join(" ");
        setOutput(ascii);
      } else {
        const text = input.split(/\s+/).map(code => String.fromCharCode(parseInt(code))).join("");
        setOutput(text);
      }
      toast.success("Converted successfully!");
    } catch {
      toast.error("Invalid input for conversion");
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <ToolLayout
      title="Text to ASCII Converter"
      description="Convert text to ASCII codes and vice versa"
      category="Text Tools"
      categoryPath="/category/text"
      keywords={["ascii converter", "text to ascii", "ascii to text", "character codes"]}
      faqs={[
        { question: "What is ASCII?", answer: "ASCII (American Standard Code for Information Interchange) assigns numeric values to characters." },
        { question: "What's the ASCII range?", answer: "Standard ASCII uses values 0-127, extended ASCII goes up to 255." }
      ]}
      howItWorks={[
        { step: 1, title: "Choose Mode", description: "Select encode (text to ASCII) or decode (ASCII to text)" },
        { step: 2, title: "Enter Input", description: "Type text or ASCII codes" },
        { step: 3, title: "Convert", description: "Get the converted result" }
      ]}
    >
      <div className="space-y-6">
        <div className="flex gap-4">
          <Button
            variant={mode === "encode" ? "default" : "outline"}
            onClick={() => setMode("encode")}
          >
            Text → ASCII
          </Button>
          <Button
            variant={mode === "decode" ? "default" : "outline"}
            onClick={() => setMode("decode")}
          >
            ASCII → Text
          </Button>
        </div>

        <div>
          <Label>{mode === "encode" ? "Enter Text" : "Enter ASCII Codes (space-separated)"}</Label>
          <Textarea
            placeholder={mode === "encode" ? "Type text here..." : "Enter ASCII codes like: 72 101 108 108 111"}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="min-h-[120px] mt-2"
          />
        </div>

        <Button onClick={convert}>
          <ArrowRightLeft className="w-4 h-4 mr-2" />
          Convert
        </Button>

        {output && (
          <div>
            <div className="flex justify-between items-center mb-2">
              <Label>{mode === "encode" ? "ASCII Codes" : "Text"}</Label>
              <Button variant="outline" size="sm" onClick={copyToClipboard}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea value={output} readOnly className="min-h-[100px] font-mono" />
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default TextToAscii;
