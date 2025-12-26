import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const MORSE_TO_TEXT: Record<string, string> = {
  '.-': 'A', '-...': 'B', '-.-.': 'C', '-..': 'D', '.': 'E', '..-.': 'F',
  '--.': 'G', '....': 'H', '..': 'I', '.---': 'J', '-.-': 'K', '.-..': 'L',
  '--': 'M', '-.': 'N', '---': 'O', '.--.': 'P', '--.-': 'Q', '.-.': 'R',
  '...': 'S', '-': 'T', '..-': 'U', '...-': 'V', '.--': 'W', '-..-': 'X',
  '-.--': 'Y', '--..': 'Z', '-----': '0', '.----': '1', '..---': '2',
  '...--': '3', '....-': '4', '.....': '5', '-....': '6', '--...': '7',
  '---..': '8', '----.': '9', '.-.-.-': '.', '--..--': ',', '..--..': '?',
  '.----.': "'", '-.-.--': '!', '-..-.': '/', '-.--.': '(', '-.--.-': ')',
  '.-...': '&', '---...': ':', '-.-.-.': ';', '-...-': '=', '.-.-.': '+',
  '-....-': '-', '..--.-': '_', '.-..-.': '"', '...-..-': '$', '.--.-.': '@',
  '/': ' '
};

const MorseDecoder = () => {
  const [input, setInput] = useState("");

  const decodeMorse = (morse: string): string => {
    return morse
      .split(" ")
      .map((code) => MORSE_TO_TEXT[code] || code)
      .join("");
  };

  const output = decodeMorse(input);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Morse Code Decoder - Morse to Text | ToolBox Pro</title>
        <meta name="description" content="Convert Morse code to text instantly. Free online Morse code decoder tool." />
        <meta name="keywords" content="morse code decoder, morse to text, decode morse, morse converter" />
      </Helmet>
      <ToolLayout
        title="Morse Code Decoder"
        description="Decode Morse code to text"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["morse", "decode", "text", "dots"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Morse Code Input</Label>
            <Textarea
              id="input"
              placeholder=".... . .-.. .-.. --- / .-- --- .-. .-.. -.."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={4}
              className="font-mono"
            />
            <p className="text-sm text-muted-foreground mt-2">
              Separate letters with spaces, words with /
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Text Output</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={4}
              className="bg-secondary"
              placeholder="Decoded text will appear here..."
            />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default MorseDecoder;
