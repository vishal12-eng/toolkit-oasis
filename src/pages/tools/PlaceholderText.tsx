import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const PlaceholderText = () => {
  const [type, setType] = useState("lorem");
  const [paragraphs, setParagraphs] = useState("3");
  const [output, setOutput] = useState("");

  const loremWords = [
    "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit",
    "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore",
    "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud",
    "exercitation", "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo",
    "consequat", "duis", "aute", "irure", "in", "reprehenderit", "voluptate",
    "velit", "esse", "cillum", "fugiat", "nulla", "pariatur", "excepteur", "sint",
    "occaecat", "cupidatat", "non", "proident", "sunt", "culpa", "qui", "officia",
    "deserunt", "mollit", "anim", "id", "est", "laborum"
  ];

  const hipsterWords = [
    "artisan", "organic", "sustainable", "farm-to-table", "kombucha", "vinyl",
    "craft", "aesthetic", "authentic", "handcrafted", "locally-sourced", "cold-pressed",
    "small-batch", "ethical", "minimalist", "curated", "bespoke", "heritage",
    "raw", "vegan", "gluten-free", "foraged", "barrel-aged", "free-range",
    "slow-roasted", "house-made", "micro-lot", "single-origin", "fair-trade"
  ];

  const techWords = [
    "synergy", "blockchain", "AI", "machine learning", "cloud", "agile", "scalable",
    "leverage", "paradigm", "ecosystem", "disrupt", "innovative", "cutting-edge",
    "next-gen", "enterprise", "solution", "platform", "microservices", "containerized",
    "DevOps", "API", "SaaS", "big data", "IoT", "automation", "optimization"
  ];

  const generateSentence = (words: string[], minWords: number = 8, maxWords: number = 15): string => {
    const length = Math.floor(Math.random() * (maxWords - minWords + 1)) + minWords;
    const sentence: string[] = [];
    for (let i = 0; i < length; i++) {
      sentence.push(words[Math.floor(Math.random() * words.length)]);
    }
    return sentence[0].charAt(0).toUpperCase() + sentence[0].slice(1) + " " + sentence.slice(1).join(" ") + ".";
  };

  const generateParagraph = (words: string[]): string => {
    const sentenceCount = Math.floor(Math.random() * 4) + 3;
    const sentences: string[] = [];
    for (let i = 0; i < sentenceCount; i++) {
      sentences.push(generateSentence(words));
    }
    return sentences.join(" ");
  };

  const generate = () => {
    const count = parseInt(paragraphs) || 3;
    let words: string[];

    switch (type) {
      case "hipster":
        words = hipsterWords;
        break;
      case "tech":
        words = techWords;
        break;
      default:
        words = loremWords;
    }

    const result: string[] = [];
    for (let i = 0; i < count; i++) {
      result.push(generateParagraph(words));
    }

    setOutput(result.join("\n\n"));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Placeholder Text Generator - Lorem Ipsum & More | ToolBox Pro</title>
        <meta name="description" content="Generate placeholder text in different styles. Lorem Ipsum, Hipster, Tech jargon and more." />
      </Helmet>
      <ToolLayout
        title="Placeholder Text Generator"
        description="Generate placeholder text in different styles"
        category="Generators"
        categoryPath="/category/generators"
        keywords={["placeholder", "text", "lorem", "hipster"]}
      >
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label className="mb-2 block">Style</Label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lorem">Lorem Ipsum</SelectItem>
                  <SelectItem value="hipster">Hipster</SelectItem>
                  <SelectItem value="tech">Tech/Corporate</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-2 block">Paragraphs</Label>
              <Input
                type="number"
                value={paragraphs}
                onChange={(e) => setParagraphs(e.target.value)}
                min={1}
                max={20}
              />
            </div>
          </div>

          <Button onClick={generate} className="w-full">
            <RefreshCw className="h-4 w-4 mr-2" />Generate Text
          </Button>

          {output && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <Label>Generated Text</Label>
                  <Button variant="outline" size="sm" onClick={handleCopy}>
                    <Copy className="h-4 w-4 mr-2" />Copy
                  </Button>
                </div>
                <Textarea value={output} readOnly rows={12} className="bg-secondary" />
              </CardContent>
            </Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default PlaceholderText;
