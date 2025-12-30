import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Copy, Search, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const KeywordExtractor = () => {
  const [input, setInput] = useState("");
  const [keywords, setKeywords] = useState<{ word: string; count: number; density: string }[]>([]);

  const stopWords = new Set([
    "the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for", "of", "with",
    "by", "from", "as", "is", "was", "are", "were", "been", "be", "have", "has", "had",
    "do", "does", "did", "will", "would", "could", "should", "may", "might", "must",
    "shall", "can", "need", "this", "that", "these", "those", "it", "its", "they",
    "them", "their", "we", "us", "our", "you", "your", "he", "him", "his", "she",
    "her", "i", "me", "my", "not", "no", "so", "if", "then", "than", "when", "where",
    "which", "who", "what", "how", "all", "each", "every", "both", "few", "more",
    "most", "other", "some", "such", "only", "own", "same", "just", "also", "very"
  ]);

  const extract = () => {
    if (!input.trim()) {
      toast.error("Please enter some text");
      return;
    }

    const words = input.toLowerCase()
      .replace(/[^\w\s]/g, " ")
      .split(/\s+/)
      .filter(word => word.length > 2 && !stopWords.has(word) && !/^\d+$/.test(word));

    const frequency: Record<string, number> = {};
    words.forEach(word => {
      frequency[word] = (frequency[word] || 0) + 1;
    });

    const totalWords = words.length;
    const sorted = Object.entries(frequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 30)
      .map(([word, count]) => ({
        word,
        count,
        density: ((count / totalWords) * 100).toFixed(2)
      }));

    setKeywords(sorted);
  };

  const copyKeywords = () => {
    const text = keywords.map(k => k.word).join(", ");
    navigator.clipboard.writeText(text);
    toast.success("Keywords copied!");
  };

  return (
    <>
      <Helmet>
        <title>Keyword Extractor - Extract Keywords from Text | ToolBox Pro</title>
        <meta name="description" content="Extract important keywords from any text. Identify key phrases and their frequency for SEO and content analysis." />
      </Helmet>
      <ToolLayout
        title="Keyword Extractor"
        description="Extract important keywords from text"
        category="SEO Tools"
        categoryPath="/category/seo"
        keywords={["keyword", "extract", "content", "seo"]}
      >
        <div className="space-y-6">
          <div>
            <Label className="mb-2 block">Input Text</Label>
            <Textarea
              placeholder="Paste your content here to extract keywords..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={8}
            />
          </div>

          <Button onClick={extract} className="w-full">
            <Search className="h-4 w-4 mr-2" />Extract Keywords
          </Button>

          {keywords.length > 0 && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <Label className="flex items-center gap-2">
                    <Tag className="h-4 w-4" />
                    Extracted Keywords ({keywords.length})
                  </Label>
                  <Button variant="outline" size="sm" onClick={copyKeywords}>
                    <Copy className="h-4 w-4 mr-2" />Copy All
                  </Button>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {keywords.slice(0, 15).map((k, i) => (
                    <Badge key={i} variant="secondary" className="text-sm">
                      {k.word}
                    </Badge>
                  ))}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2">Keyword</th>
                        <th className="text-center py-2">Count</th>
                        <th className="text-right py-2">Density</th>
                      </tr>
                    </thead>
                    <tbody>
                      {keywords.map((k, i) => (
                        <tr key={i} className="border-b">
                          <td className="py-2 font-medium">{k.word}</td>
                          <td className="text-center py-2">{k.count}</td>
                          <td className="text-right py-2">{k.density}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default KeywordExtractor;
