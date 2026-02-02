import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Copy, Smile } from "lucide-react";
import { toast } from "sonner";

const EmojiFrequency = () => {
  const [input, setInput] = useState("");
  const [emojiStats, setEmojiStats] = useState<{ emoji: string; count: number; percentage: string }[]>([]);
  const [totalEmojis, setTotalEmojis] = useState(0);
  const [uniqueEmojis, setUniqueEmojis] = useState(0);

  const analyzeEmojis = () => {
    // Regex to match emojis
    const emojiRegex = /[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|[\u{1F900}-\u{1F9FF}]|[\u{1FA00}-\u{1FA6F}]|[\u{1FA70}-\u{1FAFF}]|[\u{231A}-\u{231B}]|[\u{23E9}-\u{23F3}]|[\u{23F8}-\u{23FA}]|[\u{25AA}-\u{25AB}]|[\u{25B6}]|[\u{25C0}]|[\u{25FB}-\u{25FE}]|[\u{2614}-\u{2615}]|[\u{2648}-\u{2653}]|[\u{267F}]|[\u{2693}]|[\u{26A1}]|[\u{26AA}-\u{26AB}]|[\u{26BD}-\u{26BE}]|[\u{26C4}-\u{26C5}]|[\u{26CE}]|[\u{26D4}]|[\u{26EA}]|[\u{26F2}-\u{26F3}]|[\u{26F5}]|[\u{26FA}]|[\u{26FD}]|[\u{2702}]|[\u{2705}]|[\u{2708}-\u{270D}]|[\u{270F}]|[\u{2712}]|[\u{2714}]|[\u{2716}]|[\u{271D}]|[\u{2721}]|[\u{2728}]|[\u{2733}-\u{2734}]|[\u{2744}]|[\u{2747}]|[\u{274C}]|[\u{274E}]|[\u{2753}-\u{2755}]|[\u{2757}]|[\u{2763}-\u{2764}]|[\u{2795}-\u{2797}]|[\u{27A1}]|[\u{27B0}]|[\u{27BF}]|[\u{2934}-\u{2935}]|[\u{2B05}-\u{2B07}]|[\u{2B1B}-\u{2B1C}]|[\u{2B50}]|[\u{2B55}]|[\u{3030}]|[\u{303D}]|[\u{3297}]|[\u{3299}]/gu;

    const emojis = input.match(emojiRegex) || [];
    const frequency: Record<string, number> = {};

    emojis.forEach(emoji => {
      frequency[emoji] = (frequency[emoji] || 0) + 1;
    });

    const total = emojis.length;
    const stats = Object.entries(frequency)
      .map(([emoji, count]) => ({
        emoji,
        count,
        percentage: total > 0 ? ((count / total) * 100).toFixed(1) : "0"
      }))
      .sort((a, b) => b.count - a.count);

    setEmojiStats(stats);
    setTotalEmojis(total);
    setUniqueEmojis(Object.keys(frequency).length);
  };

  const copyResults = () => {
    const results = emojiStats.map(s => `${s.emoji}: ${s.count} (${s.percentage}%)`).join("\n");
    navigator.clipboard.writeText(results);
    toast.success("Results copied to clipboard!");
  };

  const faqItems = [
    {
      question: "What is an emoji frequency counter?",
      answer: "An emoji frequency counter analyzes text to count how many times each emoji appears, showing you which emojis are used most often and their distribution."
    },
    {
      question: "Why would I need to count emoji frequency?",
      answer: "It's useful for social media analysis, sentiment analysis, content moderation, understanding communication patterns, and optimizing emoji usage in marketing."
    },
    {
      question: "Does this tool count all types of emojis?",
      answer: "Yes, the tool counts standard Unicode emojis including faces, objects, symbols, flags, and more from the Unicode emoji specification."
    }
  ];

  const howItWorks = [
    { step: 1, title: "Paste text", description: "Paste text containing emojis in the input field" },
    { step: 2, title: "Analyze", description: "Click 'Analyze Emojis' to scan the text" },
    { step: 3, title: "View results", description: "View the frequency breakdown with counts and percentages" },
    { step: 4, title: "Copy", description: "Copy results to use in your analysis" }
  ];

  return (
    <ToolLayout
      title="Emoji Frequency Counter"
      description="Analyze emoji usage in text with detailed frequency statistics"
      category="text"
      categoryPath="/category/text"
      keywords={["emoji counter", "emoji frequency", "emoji analyzer", "emoji statistics", "text analysis"]}
      faqs={faqItems}
      howItWorks={howItWorks}
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="input">Enter Text with Emojis</Label>
          <Textarea
            id="input"
            placeholder="Paste your text here... 😀🎉👍"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="min-h-[150px] font-mono bg-background/50 border-border/50"
          />
        </div>

        <Button onClick={analyzeEmojis} className="w-full">
          <Smile className="mr-2 h-4 w-4" />
          Analyze Emojis
        </Button>

        {totalEmojis > 0 && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex gap-4">
                <div className="text-sm">
                  <span className="text-muted-foreground">Total Emojis: </span>
                  <span className="font-bold text-primary">{totalEmojis}</span>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Unique: </span>
                  <span className="font-bold text-primary">{uniqueEmojis}</span>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={copyResults}>
                <Copy className="mr-2 h-3 w-3" />
                Copy Results
              </Button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {emojiStats.map((stat, index) => (
                <div
                  key={index}
                  className="p-3 rounded-lg bg-card border border-border/50 flex items-center justify-between"
                >
                  <span className="text-2xl">{stat.emoji}</span>
                  <div className="text-right">
                    <div className="font-bold">{stat.count}</div>
                    <div className="text-xs text-muted-foreground">{stat.percentage}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {totalEmojis === 0 && input.length > 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No emojis found in the text
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default EmojiFrequency;
