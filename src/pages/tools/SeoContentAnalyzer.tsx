import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, XCircle, AlertCircle, Search } from "lucide-react";

interface AnalysisResult {
  score: number;
  checks: { label: string; status: "pass" | "fail" | "warning"; message: string }[];
}

const SeoContentAnalyzer = () => {
  const [content, setContent] = useState("");
  const [keyword, setKeyword] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const analyze = () => {
    if (!content || !keyword) return;

    const checks: AnalysisResult["checks"] = [];
    const lowerContent = content.toLowerCase();
    const lowerKeyword = keyword.toLowerCase();
    const words = content.split(/\s+/).filter(Boolean);
    const wordCount = words.length;
    const sentences = content.split(/[.!?]+/).filter(Boolean);
    const paragraphs = content.split(/\n\n+/).filter(Boolean);

    // Word count check
    if (wordCount >= 300) {
      checks.push({ label: "Word Count", status: "pass", message: `${wordCount} words (300+ recommended)` });
    } else {
      checks.push({ label: "Word Count", status: "fail", message: `${wordCount} words (need 300+)` });
    }

    // Keyword presence
    const keywordCount = (lowerContent.match(new RegExp(lowerKeyword, "g")) || []).length;
    const keywordDensity = ((keywordCount / wordCount) * 100).toFixed(2);
    
    if (keywordCount >= 2 && parseFloat(keywordDensity) <= 3) {
      checks.push({ label: "Keyword Density", status: "pass", message: `${keywordDensity}% (${keywordCount} occurrences)` });
    } else if (keywordCount === 0) {
      checks.push({ label: "Keyword Density", status: "fail", message: "Keyword not found in content" });
    } else if (parseFloat(keywordDensity) > 3) {
      checks.push({ label: "Keyword Density", status: "warning", message: `${keywordDensity}% (may be too high)` });
    } else {
      checks.push({ label: "Keyword Density", status: "warning", message: `${keywordDensity}% (consider adding more)` });
    }

    // Keyword in first 100 words
    const first100 = words.slice(0, 100).join(" ").toLowerCase();
    if (first100.includes(lowerKeyword)) {
      checks.push({ label: "Keyword in Introduction", status: "pass", message: "Found in first 100 words" });
    } else {
      checks.push({ label: "Keyword in Introduction", status: "warning", message: "Not found in first 100 words" });
    }

    // Sentence length
    const avgSentenceLength = words.length / sentences.length;
    if (avgSentenceLength <= 20) {
      checks.push({ label: "Sentence Length", status: "pass", message: `${avgSentenceLength.toFixed(1)} words average` });
    } else {
      checks.push({ label: "Sentence Length", status: "warning", message: `${avgSentenceLength.toFixed(1)} words (try shorter)` });
    }

    // Paragraph count
    if (paragraphs.length >= 3) {
      checks.push({ label: "Paragraph Structure", status: "pass", message: `${paragraphs.length} paragraphs` });
    } else {
      checks.push({ label: "Paragraph Structure", status: "warning", message: "Add more paragraphs for readability" });
    }

    // Reading time
    const readingTime = Math.ceil(wordCount / 200);
    checks.push({ label: "Reading Time", status: "pass", message: `~${readingTime} minute(s)` });

    // Calculate score
    const passCount = checks.filter(c => c.status === "pass").length;
    const score = Math.round((passCount / checks.length) * 100);

    setResult({ score, checks });
  };

  const getStatusIcon = (status: "pass" | "fail" | "warning") => {
    switch (status) {
      case "pass": return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "fail": return <XCircle className="h-5 w-5 text-red-500" />;
      case "warning": return <AlertCircle className="h-5 w-5 text-yellow-500" />;
    }
  };

  return (
    <>
      <Helmet>
        <title>SEO Content Analyzer - Optimize Content for Search | ToolBox Pro</title>
        <meta name="description" content="Analyze your content for SEO optimization. Check keyword density, readability, and get improvement suggestions." />
      </Helmet>
      <ToolLayout
        title="SEO Content Analyzer"
        description="Analyze content for SEO optimization"
        category="SEO Tools"
        categoryPath="/category/seo"
        keywords={["seo", "content", "analysis", "optimize"]}
      >
        <div className="space-y-6">
          <div>
            <Label className="mb-2 block">Target Keyword</Label>
            <Input
              placeholder="Enter your focus keyword..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
          
          <div>
            <Label className="mb-2 block">Content</Label>
            <Textarea
              placeholder="Paste your content here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={10}
            />
          </div>

          <Button onClick={analyze} disabled={!content || !keyword} className="w-full">
            <Search className="h-4 w-4 mr-2" />Analyze Content
          </Button>

          {result && (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>SEO Score</span>
                    <span className={`text-2xl ${result.score >= 70 ? "text-green-500" : result.score >= 40 ? "text-yellow-500" : "text-red-500"}`}>
                      {result.score}%
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Progress value={result.score} className="h-3" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Analysis Results</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {result.checks.map((check, i) => (
                    <div key={i} className="flex items-center justify-between p-2 bg-muted rounded">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(check.status)}
                        <span className="font-medium">{check.label}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{check.message}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default SeoContentAnalyzer;
