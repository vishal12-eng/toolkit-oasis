import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const WordFrequency = () => {
  const [input, setInput] = useState("");
  const [caseSensitive, setCaseSensitive] = useState(false);

  const wordFrequency = useMemo(() => {
    if (!input.trim()) return [];
    
    const text = caseSensitive ? input : input.toLowerCase();
    const words = text.match(/\b[a-zA-Z']+\b/g) || [];
    
    const frequency: Record<string, number> = {};
    words.forEach(word => {
      frequency[word] = (frequency[word] || 0) + 1;
    });
    
    return Object.entries(frequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 100);
  }, [input, caseSensitive]);

  const totalWords = input.match(/\b[a-zA-Z']+\b/g)?.length || 0;
  const uniqueWords = wordFrequency.length;

  return (
    <>
      <Helmet>
        <title>Word Frequency Counter - Analyze Word Frequency | ToolBox Pro</title>
        <meta name="description" content="Count word frequency in any text. See which words appear most often with this free word frequency analyzer." />
        <meta name="keywords" content="word frequency, word count, text analysis, word counter, frequency analyzer" />
      </Helmet>
      <ToolLayout
        title="Word Frequency Counter"
        description="Count word frequency in text"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["word", "frequency", "count", "analysis"]}
      >
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Switch checked={caseSensitive} onCheckedChange={setCaseSensitive} id="case" />
            <Label htmlFor="case">Case Sensitive</Label>
          </div>

          <div>
            <Label htmlFor="input" className="mb-2 block">Input Text</Label>
            <Textarea
              id="input"
              placeholder="Enter or paste text to analyze word frequency..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={6}
            />
          </div>

          <div className="p-4 bg-secondary/50 rounded-lg">
            <p className="text-sm">
              <span className="font-medium">{totalWords}</span> total words • 
              <span className="font-medium ml-1">{uniqueWords}</span> unique words
            </p>
          </div>

          {wordFrequency.length > 0 && (
            <div>
              <Label className="mb-2 block">Word Frequency (Top 100)</Label>
              <div className="max-h-[400px] overflow-y-auto rounded-lg border border-border">
                <table className="w-full">
                  <thead className="bg-secondary sticky top-0">
                    <tr>
                      <th className="text-left p-3 font-medium">#</th>
                      <th className="text-left p-3 font-medium">Word</th>
                      <th className="text-right p-3 font-medium">Count</th>
                      <th className="text-right p-3 font-medium">%</th>
                    </tr>
                  </thead>
                  <tbody>
                    {wordFrequency.map(([word, count], index) => (
                      <tr key={word} className="border-t border-border/50">
                        <td className="p-3 text-muted-foreground">{index + 1}</td>
                        <td className="p-3 font-mono">{word}</td>
                        <td className="p-3 text-right">{count}</td>
                        <td className="p-3 text-right text-muted-foreground">
                          {((count / totalWords) * 100).toFixed(1)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default WordFrequency;
