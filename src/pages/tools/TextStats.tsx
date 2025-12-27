import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const TextStats = () => {
  const [text, setText] = useState("");

  const getStats = () => {
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g, "").length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim()).length;
    const paragraphs = text.split(/\n\n+/).filter(p => p.trim()).length;
    const lines = text.split(/\n/).length;
    const avgWordLength = words > 0 ? (charsNoSpace / words).toFixed(1) : "0";
    const readingTime = Math.ceil(words / 200);
    const speakingTime = Math.ceil(words / 150);
    const uniqueWords = new Set(text.toLowerCase().match(/\b[a-z]+\b/g) || []).size;

    return [
      { label: "Characters", value: chars },
      { label: "Characters (no spaces)", value: charsNoSpace },
      { label: "Words", value: words },
      { label: "Unique Words", value: uniqueWords },
      { label: "Sentences", value: sentences },
      { label: "Paragraphs", value: paragraphs },
      { label: "Lines", value: lines },
      { label: "Avg Word Length", value: avgWordLength },
      { label: "Reading Time", value: `${readingTime} min` },
      { label: "Speaking Time", value: `${speakingTime} min` },
    ];
  };

  return (
    <>
      <Helmet>
        <title>Text Statistics - Analyze Text Online | ToolBox Pro</title>
        <meta name="description" content="Get detailed statistics about your text including word count, reading time, and more." />
      </Helmet>
      <ToolLayout
        title="Text Statistics"
        description="Get detailed statistics about text"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["statistics", "text", "analysis", "info"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="text" className="mb-2 block">Enter Your Text</Label>
            <Textarea
              id="text"
              placeholder="Paste your text here for analysis..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={8}
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {getStats().map((stat, i) => (
              <Card key={i}>
                <CardContent className="p-3 text-center">
                  <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default TextStats;
