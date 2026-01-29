import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const TextCaseStats = () => {
  const [text, setText] = useState("");

  const stats = useMemo(() => {
    if (!text) {
      return {
        total: 0,
        uppercase: 0,
        lowercase: 0,
        numbers: 0,
        spaces: 0,
        special: 0,
        uppercasePercent: 0,
        lowercasePercent: 0,
        numbersPercent: 0,
        spacesPercent: 0,
        specialPercent: 0,
      };
    }

    const chars = text.split("");
    const total = chars.length;
    const uppercase = chars.filter((c) => c >= "A" && c <= "Z").length;
    const lowercase = chars.filter((c) => c >= "a" && c <= "z").length;
    const numbers = chars.filter((c) => c >= "0" && c <= "9").length;
    const spaces = chars.filter((c) => c === " ").length;
    const special = total - uppercase - lowercase - numbers - spaces;

    return {
      total,
      uppercase,
      lowercase,
      numbers,
      spaces,
      special,
      uppercasePercent: total > 0 ? (uppercase / total) * 100 : 0,
      lowercasePercent: total > 0 ? (lowercase / total) * 100 : 0,
      numbersPercent: total > 0 ? (numbers / total) * 100 : 0,
      spacesPercent: total > 0 ? (spaces / total) * 100 : 0,
      specialPercent: total > 0 ? (special / total) * 100 : 0,
    };
  }, [text]);

  const faqs = [
    { question: "What is text case analysis?", answer: "Text case analysis breaks down your text by character types: uppercase letters, lowercase letters, numbers, spaces, and special characters." },
    { question: "Why analyze text case distribution?", answer: "Understanding case distribution helps with data validation, password strength analysis, writing style assessment, and detecting ALL CAPS or unusual text patterns." },
    { question: "What counts as a special character?", answer: "Special characters include punctuation marks, symbols (!@#$%^&*), emojis, and any non-alphanumeric, non-space characters." },
    { question: "Is this tool useful for coding?", answer: "Yes! Developers use it to analyze variable naming conventions, check for consistent casing styles, and validate input patterns." },
  ];

  const howItWorks = [
    { step: 1, title: "Paste Your Text", description: "Enter or paste any text you want to analyze." },
    { step: 2, title: "View Statistics", description: "See real-time breakdown of character types." },
    { step: 3, title: "Analyze Results", description: "Use the percentages to understand your text composition." },
  ];

  const statItems = [
    { label: "Uppercase", value: stats.uppercase, percent: stats.uppercasePercent, color: "bg-blue-500" },
    { label: "Lowercase", value: stats.lowercase, percent: stats.lowercasePercent, color: "bg-green-500" },
    { label: "Numbers", value: stats.numbers, percent: stats.numbersPercent, color: "bg-yellow-500" },
    { label: "Spaces", value: stats.spaces, percent: stats.spacesPercent, color: "bg-purple-500" },
    { label: "Special", value: stats.special, percent: stats.specialPercent, color: "bg-pink-500" },
  ];

  return (
    <>
      <Helmet>
        <title>Text Case Statistics - Analyze Character Types | Toolnix</title>
        <meta name="description" content="Analyze text case distribution. Count uppercase, lowercase, numbers, spaces, and special characters with percentages." />
      </Helmet>
      <ToolLayout
        title="Text Case Statistics"
        description="Analyze text case distribution and character types"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["text case", "character analysis", "uppercase count", "lowercase count", "text statistics"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <div className="space-y-6">
          <div className="space-y-2">
            <Textarea
              placeholder="Enter or paste your text here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="min-h-[150px] font-mono"
            />
            <p className="text-sm text-muted-foreground text-right">
              Total Characters: {stats.total}
            </p>
          </div>

          <div className="grid gap-4">
            {statItems.map((item) => (
              <Card key={item.label} className="bg-secondary/50">
                <CardContent className="py-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{item.label}</span>
                    <span className="text-muted-foreground">
                      {item.value} ({item.percent.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} transition-all duration-300`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {stats.total > 0 && (
            <Card className="bg-secondary/50">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-4">Quick Summary</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-primary">{stats.total}</p>
                    <p className="text-sm text-muted-foreground">Total Characters</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.uppercase + stats.lowercase}</p>
                    <p className="text-sm text-muted-foreground">Letters</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {stats.lowercase > 0 ? (stats.uppercase / stats.lowercase).toFixed(2) : "N/A"}
                    </p>
                    <p className="text-sm text-muted-foreground">Upper/Lower Ratio</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default TextCaseStats;
