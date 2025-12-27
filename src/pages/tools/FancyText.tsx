import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const FancyText = () => {
  const [input, setInput] = useState("");

  const transforms: { name: string; transform: (s: string) => string }[] = [
    { name: "Bold", transform: (s) => s.split("").map(c => String.fromCodePoint((c.charCodeAt(0) >= 65 && c.charCodeAt(0) <= 90) ? c.charCodeAt(0) + 119743 : (c.charCodeAt(0) >= 97 && c.charCodeAt(0) <= 122) ? c.charCodeAt(0) + 119737 : c.charCodeAt(0))).join("") },
    { name: "Italic", transform: (s) => s.split("").map(c => String.fromCodePoint((c.charCodeAt(0) >= 65 && c.charCodeAt(0) <= 90) ? c.charCodeAt(0) + 119795 : (c.charCodeAt(0) >= 97 && c.charCodeAt(0) <= 122) ? c.charCodeAt(0) + 119789 : c.charCodeAt(0))).join("") },
    { name: "Circled", transform: (s) => s.split("").map(c => (c.charCodeAt(0) >= 65 && c.charCodeAt(0) <= 90) ? String.fromCodePoint(c.charCodeAt(0) + 9333) : (c.charCodeAt(0) >= 97 && c.charCodeAt(0) <= 122) ? String.fromCodePoint(c.charCodeAt(0) + 9327) : c).join("") },
    { name: "Squared", transform: (s) => s.toUpperCase().split("").map(c => (c.charCodeAt(0) >= 65 && c.charCodeAt(0) <= 90) ? String.fromCodePoint(c.charCodeAt(0) + 127183) : c).join("") },
    { name: "Upside Down", transform: (s) => s.split("").map(c => "ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz"["abcdefghijklmnopqrstuvwxyz".indexOf(c.toLowerCase())] || c).reverse().join("") },
    { name: "Strikethrough", transform: (s) => s.split("").join("\u0336") + "\u0336" },
    { name: "Underline", transform: (s) => s.split("").join("\u0332") + "\u0332" },
    { name: "Wide", transform: (s) => s.split("").map(c => c.charCodeAt(0) >= 33 && c.charCodeAt(0) <= 126 ? String.fromCodePoint(c.charCodeAt(0) + 65248) : c).join("") },
  ];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Fancy Text Generator - Unicode Text Styles | ToolBox Pro</title>
        <meta name="description" content="Generate fancy unicode text styles for social media. Free online fancy text generator." />
      </Helmet>
      <ToolLayout
        title="Fancy Text Generator"
        description="Generate fancy unicode text styles"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["fancy", "unicode", "text", "fonts"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Enter Your Text</Label>
            <Input
              id="input"
              placeholder="Type your text here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>

          {input && (
            <div className="grid gap-3">
              {transforms.map((t, i) => (
                <Card key={i}>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">{t.name}</div>
                      <div className="font-medium text-lg">{t.transform(input)}</div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => handleCopy(t.transform(input))}>
                      <Copy className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default FancyText;
