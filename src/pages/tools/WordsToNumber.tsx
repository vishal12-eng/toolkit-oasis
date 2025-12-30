import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";

const WordsToNumber = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<number | null>(null);

  const wordToNum: Record<string, number> = {
    zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5,
    six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
    eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
    sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
    twenty: 20, thirty: 30, forty: 40, fifty: 50,
    sixty: 60, seventy: 70, eighty: 80, ninety: 90
  };

  const multipliers: Record<string, number> = {
    hundred: 100,
    thousand: 1000,
    million: 1000000,
    billion: 1000000000,
    trillion: 1000000000000
  };

  const convert = () => {
    if (!input.trim()) {
      toast.error("Please enter words");
      return;
    }

    const words = input.toLowerCase()
      .replace(/[^a-z\s-]/g, "")
      .replace(/-/g, " ")
      .split(/\s+/)
      .filter(Boolean);

    let current = 0;
    let total = 0;

    for (const word of words) {
      if (word === "and") continue;

      if (wordToNum[word] !== undefined) {
        current += wordToNum[word];
      } else if (multipliers[word]) {
        const mult = multipliers[word];
        if (mult === 100) {
          current *= mult;
        } else {
          current *= mult;
          total += current;
          current = 0;
        }
      } else {
        toast.error(`Unknown word: "${word}"`);
        return;
      }
    }

    total += current;
    setResult(total);
    toast.success("Converted!");
  };

  const copyResult = () => {
    if (result !== null) {
      navigator.clipboard.writeText(result.toString());
      toast.success("Copied!");
    }
  };

  const examples = [
    "twenty three",
    "one hundred forty five",
    "one thousand two hundred thirty four",
    "one million five hundred thousand"
  ];

  return (
    <>
      <Helmet>
        <title>Words to Number Converter | ToolBox Pro</title>
        <meta name="description" content="Convert written numbers to digits. Transform 'one hundred twenty three' to 123." />
      </Helmet>
      <ToolLayout
        title="Words to Number Converter"
        description="Convert written numbers to digits"
        category="Converters"
        categoryPath="/category/converters"
        keywords={["words", "number", "convert", "parse"]}
      >
        <div className="space-y-6">
          <div>
            <Label className="mb-2 block">Number in Words</Label>
            <Textarea
              placeholder="e.g., one hundred twenty three"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={3}
            />
          </div>

          <Button onClick={convert} className="w-full">
            <RefreshCw className="h-4 w-4 mr-2" />Convert to Number
          </Button>

          {result !== null && (
            <Card>
              <CardContent className="p-6 text-center">
                <Label className="text-muted-foreground mb-2 block">Result</Label>
                <div className="text-4xl font-bold font-mono">{result.toLocaleString()}</div>
                <Button variant="outline" size="sm" onClick={copyResult} className="mt-4">
                  <Copy className="h-4 w-4 mr-2" />Copy
                </Button>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardContent className="p-4">
              <Label className="mb-3 block">Examples (click to try)</Label>
              <div className="space-y-2">
                {examples.map((ex, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    size="sm"
                    className="mr-2 mb-2"
                    onClick={() => setInput(ex)}
                  >
                    {ex}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default WordsToNumber;
