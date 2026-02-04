import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, Radio } from "lucide-react";
import { toast } from "sonner";

const natoAlphabet: Record<string, string> = {
  A: "Alpha", B: "Bravo", C: "Charlie", D: "Delta", E: "Echo",
  F: "Foxtrot", G: "Golf", H: "Hotel", I: "India", J: "Juliet",
  K: "Kilo", L: "Lima", M: "Mike", N: "November", O: "Oscar",
  P: "Papa", Q: "Quebec", R: "Romeo", S: "Sierra", T: "Tango",
  U: "Uniform", V: "Victor", W: "Whiskey", X: "X-ray", Y: "Yankee",
  Z: "Zulu", "0": "Zero", "1": "One", "2": "Two", "3": "Three",
  "4": "Four", "5": "Five", "6": "Six", "7": "Seven", "8": "Eight", "9": "Niner"
};

const NatoAlphabet = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const convertToNato = () => {
    if (!input.trim()) {
      toast.error("Please enter text to convert");
      return;
    }

    const result = input.toUpperCase().split("").map(char => {
      if (natoAlphabet[char]) return natoAlphabet[char];
      if (char === " ") return "|";
      return char;
    }).join(" ");

    setOutput(result);
    toast.success("Converted to NATO alphabet!");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <ToolLayout
      title="NATO Alphabet Converter"
      description="Convert text to NATO phonetic alphabet for clear communication"
      category="Text Tools"
      categoryPath="/category/text"
      keywords={["nato alphabet", "phonetic alphabet", "spelling alphabet", "military alphabet"]}
      faqs={[
        { question: "What is the NATO alphabet?", answer: "It's a standardized spelling alphabet used internationally for clear radio communication." },
        { question: "Why use the NATO alphabet?", answer: "It prevents miscommunication by using distinct words for each letter." }
      ]}
      howItWorks={[
        { step: 1, title: "Enter Text", description: "Type any word or phrase" },
        { step: 2, title: "Convert", description: "Get the NATO phonetic representation" },
        { step: 3, title: "Use It", description: "Spell out words clearly over phone or radio" }
      ]}
    >
      <div className="space-y-6">
        <div>
          <Label>Enter Text</Label>
          <Input
            placeholder="Type text to convert..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="mt-2"
          />
        </div>

        <Button onClick={convertToNato}>
          <Radio className="w-4 h-4 mr-2" />
          Convert to NATO
        </Button>

        {output && (
          <div>
            <div className="flex justify-between items-center mb-2">
              <Label>NATO Phonetic</Label>
              <Button variant="outline" size="sm" onClick={copyToClipboard}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea value={output} readOnly className="min-h-[100px]" />
          </div>
        )}

        <div className="mt-6 p-4 bg-secondary/50 rounded-lg">
          <h3 className="font-semibold mb-3">NATO Alphabet Reference</h3>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-9 gap-2 text-sm">
            {Object.entries(natoAlphabet).slice(0, 26).map(([letter, word]) => (
              <div key={letter} className="p-2 bg-background rounded text-center">
                <span className="font-bold">{letter}</span>
                <span className="text-muted-foreground text-xs block">{word}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

export default NatoAlphabet;
