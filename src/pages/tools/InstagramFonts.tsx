import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const InstagramFonts = () => {
  const [text, setText] = useState("");

  const fontStyles = [
    { name: "Bold", transform: (t: string) => t.split('').map(c => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(code - 65 + 0x1D400);
      if (code >= 97 && code <= 122) return String.fromCodePoint(code - 97 + 0x1D41A);
      return c;
    }).join('') },
    { name: "Italic", transform: (t: string) => t.split('').map(c => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(code - 65 + 0x1D434);
      if (code >= 97 && code <= 122) return String.fromCodePoint(code - 97 + 0x1D44E);
      return c;
    }).join('') },
    { name: "Bold Italic", transform: (t: string) => t.split('').map(c => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(code - 65 + 0x1D468);
      if (code >= 97 && code <= 122) return String.fromCodePoint(code - 97 + 0x1D482);
      return c;
    }).join('') },
    { name: "Script", transform: (t: string) => t.split('').map(c => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(code - 65 + 0x1D4D0);
      if (code >= 97 && code <= 122) return String.fromCodePoint(code - 97 + 0x1D4EA);
      return c;
    }).join('') },
    { name: "Fraktur", transform: (t: string) => t.split('').map(c => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(code - 65 + 0x1D56C);
      if (code >= 97 && code <= 122) return String.fromCodePoint(code - 97 + 0x1D586);
      return c;
    }).join('') },
    { name: "Monospace", transform: (t: string) => t.split('').map(c => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(code - 65 + 0x1D670);
      if (code >= 97 && code <= 122) return String.fromCodePoint(code - 97 + 0x1D68A);
      return c;
    }).join('') },
    { name: "Double-Struck", transform: (t: string) => t.split('').map(c => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(code - 65 + 0x1D538);
      if (code >= 97 && code <= 122) return String.fromCodePoint(code - 97 + 0x1D552);
      return c;
    }).join('') },
    { name: "Circled", transform: (t: string) => t.split('').map(c => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(code - 65 + 0x24B6);
      if (code >= 97 && code <= 122) return String.fromCodePoint(code - 97 + 0x24D0);
      return c;
    }).join('') },
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Instagram Fonts Generator - Fancy Text for Bio</title>
        <meta name="description" content="Generate fancy fonts for your Instagram bio, posts, and comments. Copy and paste unique text styles." />
      </Helmet>
      <ToolLayout
        title="Instagram Fonts Generator"
        description="Create fancy fonts for your Instagram bio and posts"
        category="Social Media Tools"
        categoryPath="/category/social"
      >
        <div className="space-y-6">
          <Textarea
            placeholder="Type your text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="min-h-[100px]"
          />
          
          <div className="grid gap-4">
            {fontStyles.map((style) => (
              <Card key={style.name}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">{style.name}</p>
                      <p className="text-lg break-all">{text ? style.transform(text) : style.transform("Sample Text")}</p>
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => copyToClipboard(style.transform(text || "Sample Text"))}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default InstagramFonts;
