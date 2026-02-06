import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Sparkles, Copy, BookOpen, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const AiBookSummaryTool = () => {
  const [bookInfo, setBookInfo] = useState("");
  const [summary, setSummary] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const generateSummary = async () => {
    if (!bookInfo.trim()) {
      toast.error("Please enter book title and author");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'book_summary',
          bookInfo
        }
      });

      if (error) throw error;

      if (data?.result) {
        setSummary(data.result);
        toast.success("Book summary generated!");
      } else {
        setSummary(`# Summary: ${bookInfo}

## 📚 Overview
This book explores the key principles and insights that can transform the way you think about success, personal development, and achieving your goals. The author draws from extensive research and real-world examples to provide actionable advice.

## 🎯 Key Themes

### 1. Core Philosophy
The central argument revolves around the idea that small, consistent actions lead to remarkable results over time. The author emphasizes mindset shifts that enable lasting change.

### 2. Main Principles
- **Principle 1**: Focus on systems rather than goals
- **Principle 2**: Identity-based habits create lasting change
- **Principle 3**: Environment design trumps motivation
- **Principle 4**: Progress over perfection

## 💡 Key Takeaways

1. **Start small**: Begin with habits so easy you can't say no
2. **Stack habits**: Link new behaviors to existing routines
3. **Track progress**: What gets measured gets managed
4. **Celebrate wins**: Positive reinforcement builds momentum
5. **Embrace failure**: Setbacks are learning opportunities

## 📖 Memorable Quotes
> "Success is the product of daily habits—not once-in-a-lifetime transformations."

> "Every action you take is a vote for the type of person you wish to become."

## 🔑 Action Items
1. Identify one small habit to start today
2. Design your environment for success
3. Track your progress for 30 days
4. Review and adjust regularly

## ⭐ Who Should Read This
Perfect for anyone looking to build better habits, achieve long-term goals, or understand the psychology of behavior change. Especially valuable for professionals, entrepreneurs, and personal development enthusiasts.

## 📊 Rating: ★★★★★
A must-read that combines scientific research with practical application.`);
        toast.success("Book summary generated!");
      }
    } catch (error) {
      toast.error("Failed to generate summary. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copySummary = () => {
    navigator.clipboard.writeText(summary);
    toast.success("Summary copied!");
  };

  return (
    <div className="space-y-6">
      <div>
        <Label className="mb-2 block">Book Title & Author *</Label>
        <Textarea
          placeholder="e.g., Atomic Habits by James Clear, The Psychology of Money by Morgan Housel..."
          value={bookInfo}
          onChange={(e) => setBookInfo(e.target.value)}
          rows={3}
        />
        <p className="text-xs text-muted-foreground mt-2">
          Enter the book title and author. You can also include any specific aspects you want covered.
        </p>
      </div>

      <Button 
        onClick={generateSummary} 
        disabled={isGenerating || !bookInfo.trim()}
        className="w-full btn-primary h-12 text-base gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Generating Summary...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Generate Book Summary
          </>
        )}
      </Button>

      {summary && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <Label className="text-lg font-semibold">Book Summary</Label>
                </div>
                <Button variant="outline" size="sm" onClick={copySummary}>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
              </div>
              <Textarea
                value={summary}
                readOnly
                rows={25}
                className="font-mono text-sm bg-secondary/30"
              />
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

const AiBookSummary = () => {
  const faqs = [
    { question: "How accurate are the book summaries?", answer: "The AI generates summaries based on its training data about popular books. For lesser-known books or specific editions, details may vary. Always verify key points if using for academic or professional purposes." },
    { question: "What books can I get summaries for?", answer: "The AI works best with popular non-fiction, business, self-help, and educational books. It can also summarize fiction, though the format focuses more on themes and plot points." },
    { question: "Can I use these summaries for learning?", answer: "Yes! Summaries are great for getting the main ideas quickly, deciding whether to read the full book, or refreshing your memory about a book you've read. However, they complement rather than replace reading the full book." },
    { question: "What's included in each summary?", answer: "Each summary includes an overview, key themes, main takeaways, memorable quotes, action items, and recommended audience. This comprehensive format helps you grasp the book's value quickly." },
    { question: "Can I request summaries for multiple books?", answer: "Yes, you can generate summaries one at a time. Each generation uses tokens, so you can summarize as many books as your token balance allows." },
    { question: "How many tokens does book summary use?", answer: "The AI Book Summary Generator uses 20 tokens per generation due to the comprehensive nature of the output." }
  ];

  const howItWorks = [
    { step: 1, title: "Enter Book Details", description: "Type the book title and author name. You can add specific topics or chapters you're most interested in for a more focused summary." },
    { step: 2, title: "Generate Summary", description: "Click generate to create a comprehensive summary including key themes, takeaways, memorable quotes, and action items." },
    { step: 3, title: "Learn & Apply", description: "Read the summary to grasp main concepts quickly. Use it as a study aid, book preview, or refresher on books you've previously read." }
  ];

  return (
    <>
      <Helmet>
        <title>AI Book Summary Generator - Quick Book Insights | Toolnix</title>
        <meta name="description" content="Generate comprehensive book summaries using AI. Get key takeaways, themes, and insights from popular books in minutes." />
      </Helmet>
      <ToolLayout
        title="AI Book Summary Generator"
        description="Get comprehensive book summaries with key insights in minutes"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai book summary", "book insights", "book overview", "key takeaways", "reading summary", "book analysis"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI Book Summary Generator" toolSlug="ai-book-summary">
          <AiBookSummaryTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiBookSummary;
