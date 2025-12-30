import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RefreshCw, Copy } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const RandomParagraph = () => {
  const [paragraphs, setParagraphs] = useState<string[]>([]);
  const [count, setCount] = useState(3);

  const words = ["lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit", "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore", "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud", "exercitation", "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo", "consequat", "duis", "aute", "irure", "in", "reprehenderit", "voluptate", "velit", "esse", "cillum", "fugiat", "nulla", "pariatur"];

  const generate = () => {
    setParagraphs(Array.from({ length: count }, () => {
      const sentenceCount = Math.floor(Math.random() * 4) + 4;
      return Array.from({ length: sentenceCount }, () => {
        const wordCount = Math.floor(Math.random() * 10) + 8;
        const sentence = Array.from({ length: wordCount }, () => words[Math.floor(Math.random() * words.length)]).join(" ");
        return sentence.charAt(0).toUpperCase() + sentence.slice(1) + ".";
      }).join(" ");
    }));
  };

  return (
    <>
      <Helmet><title>Random Paragraph Generator</title></Helmet>
      <ToolLayout title="Random Paragraph Generator" description="Generate random paragraphs" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <div className="flex gap-4 items-end">
            <div className="w-32"><Label>Paragraphs</Label><Input type="number" min={1} max={10} value={count} onChange={(e) => setCount(parseInt(e.target.value) || 3)} /></div>
            <Button onClick={generate}><RefreshCw className="h-4 w-4 mr-2" />Generate</Button>
          </div>
          {paragraphs.length > 0 && (
            <Card><CardContent className="p-4 space-y-4">
              {paragraphs.map((p, i) => <p key={i} className="text-muted-foreground">{p}</p>)}
              <Button variant="outline" size="sm" onClick={() => { navigator.clipboard.writeText(paragraphs.join("\n\n")); toast.success("Copied!"); }}><Copy className="h-4 w-4 mr-2" />Copy All</Button>
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default RandomParagraph;
