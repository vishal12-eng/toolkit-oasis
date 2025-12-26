import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const MORSE_CODE: Record<string, string> = {
  'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
  'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
  'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
  'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
  'Y': '-.--', 'Z': '--..', '0': '-----', '1': '.----', '2': '..---',
  '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
  '8': '---..', '9': '----.', '.': '.-.-.-', ',': '--..--', '?': '..--..',
  "'": '.----.', '!': '-.-.--', '/': '-..-.', '(': '-.--.', ')': '-.--.-',
  '&': '.-...', ':': '---...', ';': '-.-.-.', '=': '-...-', '+': '.-.-.',
  '-': '-....-', '_': '..--.-', '"': '.-..-.', '$': '...-..-', '@': '.--.-.',
  ' ': '/'
};

const MorseEncoder = () => {
  const [input, setInput] = useState("");

  const encodeToMorse = (text: string): string => {
    return text
      .toUpperCase()
      .split("")
      .map((char) => MORSE_CODE[char] || char)
      .join(" ");
  };

  const output = encodeToMorse(input);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Morse Code Encoder - Text to Morse Code | ToolBox Pro</title>
        <meta name="description" content="Convert text to Morse code instantly. Free online Morse code encoder supporting letters, numbers, and punctuation." />
        <meta name="keywords" content="morse code encoder, text to morse, morse converter, encode morse" />
      </Helmet>
      <ToolLayout
        title="Morse Code Encoder"
        description="Encode text to Morse code"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["morse", "code", "encode", "dots"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Input Text</Label>
            <Textarea
              id="input"
              placeholder="Enter text to encode to Morse code..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={4}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Morse Code Output</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={4}
              className="font-mono bg-secondary text-lg tracking-wider"
              placeholder="Morse code will appear here..."
            />
          </div>

          <div className="text-sm text-muted-foreground">
            <p><strong>Legend:</strong> Dot (.) = short signal, Dash (-) = long signal, Space = letter separator, / = word separator</p>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default MorseEncoder;
