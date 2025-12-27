import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const InvisibleText = () => {
  const [count, setCount] = useState(1);

  const invisibleChars = [
    { name: "Zero Width Space", char: "\u200B", code: "U+200B" },
    { name: "Zero Width Non-Joiner", char: "\u200C", code: "U+200C" },
    { name: "Zero Width Joiner", char: "\u200D", code: "U+200D" },
    { name: "Word Joiner", char: "\u2060", code: "U+2060" },
    { name: "Hangul Filler", char: "\u3164", code: "U+3164" },
    { name: "Braille Blank", char: "\u2800", code: "U+2800" },
  ];

  const handleCopy = (char: string) => {
    const text = char.repeat(count);
    navigator.clipboard.writeText(text);
    toast.success(`Copied ${count} invisible character(s)!`);
  };

  return (
    <>
      <Helmet>
        <title>Invisible Text Generator - Zero Width Characters | ToolBox Pro</title>
        <meta name="description" content="Generate invisible unicode characters for text. Free online invisible text generator." />
      </Helmet>
      <ToolLayout
        title="Invisible Text Generator"
        description="Generate invisible unicode characters"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["invisible", "hidden", "text", "empty"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="count" className="mb-2 block">Number of Characters</Label>
            <Input
              id="count"
              type="number"
              min={1}
              max={1000}
              value={count}
              onChange={(e) => setCount(Math.max(1, parseInt(e.target.value) || 1))}
            />
          </div>

          <div className="grid gap-3">
            {invisibleChars.map((item, i) => (
              <Card key={i}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div>
                    <div className="font-medium">{item.name}</div>
                    <div className="text-sm text-muted-foreground">{item.code}</div>
                  </div>
                  <Button onClick={() => handleCopy(item.char)}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy {count}x
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default InvisibleText;
