import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const KeywordDensity = () => {
  const [content, setContent] = useState("");
  const [keyword, setKeyword] = useState("");

  const analysis = useMemo(() => {
    if (!content.trim()) return null;

    const words = content.toLowerCase().match(/\b[a-z']+\b/g) || [];
    const totalWords = words.length;

    // Word frequency
    const frequency: Record<string, number> = {};
    words.forEach(word => {
      if (word.length > 2) {
        frequency[word] = (frequency[word] || 0) + 1;
      }
    });

    const topWords = Object.entries(frequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([word, count]) => ({
        word,
        count,
        density: ((count / totalWords) * 100).toFixed(2)
      }));

    // Keyword analysis
    let keywordCount = 0;
    let keywordDensity = "0.00";
    if (keyword.trim()) {
      const keywordLower = keyword.toLowerCase();
      const regex = new RegExp(`\\b${keywordLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
      const matches = content.match(regex);
      keywordCount = matches ? matches.length : 0;
      keywordDensity = ((keywordCount / totalWords) * 100).toFixed(2);
    }

    return { totalWords, topWords, keywordCount, keywordDensity };
  }, [content, keyword]);

  const getDensityColor = (density: number) => {
    if (density < 1) return "text-yellow-400";
    if (density <= 3) return "text-green-400";
    return "text-red-400";
  };

  return (
    <>
      <Helmet>
        <title>Keyword Density Checker - Analyze Content Keywords | ToolBox Pro</title>
        <meta name="description" content="Check keyword density in your content. Optimize for SEO with the right keyword frequency." />
      </Helmet>
      <ToolLayout
        title="Keyword Density Checker"
        description="Check keyword density in content"
        category="SEO Tools"
        categoryPath="/category/seo"
        keywords={["keyword", "density", "seo", "analysis"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="keyword" className="mb-2 block">Target Keyword</Label>
            <Input
              id="keyword"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Enter your target keyword..."
            />
          </div>

          <div>
            <Label htmlFor="content" className="mb-2 block">Content</Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={10}
              placeholder="Paste your content here..."
            />
          </div>

          {analysis && (
            <>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-secondary rounded-lg text-center">
                  <p className="text-2xl font-bold">{analysis.totalWords}</p>
                  <p className="text-sm text-muted-foreground">Total Words</p>
                </div>
                {keyword && (
                  <>
                    <div className="p-4 bg-secondary rounded-lg text-center">
                      <p className="text-2xl font-bold">{analysis.keywordCount}</p>
                      <p className="text-sm text-muted-foreground">Keyword Count</p>
                    </div>
                    <div className="p-4 bg-secondary rounded-lg text-center col-span-2">
                      <p className={`text-2xl font-bold ${getDensityColor(parseFloat(analysis.keywordDensity))}`}>
                        {analysis.keywordDensity}%
                      </p>
                      <p className="text-sm text-muted-foreground">Keyword Density</p>
                    </div>
                  </>
                )}
              </div>

              {keyword && (
                <div className="p-4 bg-secondary/50 rounded-lg">
                  <p className="text-sm">
                    {parseFloat(analysis.keywordDensity) < 1 && (
                      <span className="text-yellow-400">Your keyword density is low. Consider adding more instances of your keyword.</span>
                    )}
                    {parseFloat(analysis.keywordDensity) >= 1 && parseFloat(analysis.keywordDensity) <= 3 && (
                      <span className="text-green-400">Good keyword density! 1-3% is ideal for SEO.</span>
                    )}
                    {parseFloat(analysis.keywordDensity) > 3 && (
                      <span className="text-red-400">Keyword density is high. This might be seen as keyword stuffing.</span>
                    )}
                  </p>
                </div>
              )}

              <div>
                <Label className="mb-2 block">Top 10 Words</Label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                  {analysis.topWords.map(({ word, count, density }) => (
                    <div key={word} className="p-3 bg-secondary rounded-lg text-center">
                      <p className="font-medium truncate">{word}</p>
                      <p className="text-xs text-muted-foreground">{count}x ({density}%)</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default KeywordDensity;
