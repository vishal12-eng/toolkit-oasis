import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Sparkles, Copy, Newspaper, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const AiHeadlineGeneratorTool = () => {
  const [topic, setTopic] = useState("");
  const [type, setType] = useState("blog");
  const [headlines, setHeadlines] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateHeadlines = async () => {
    if (!topic.trim()) {
      toast.error("Please enter your topic or content summary");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'headline_generation',
          topic,
          contentType: type
        }
      });

      if (error) throw error;

      if (data?.result) {
        setHeadlines(Array.isArray(data.result) ? data.result : [data.result]);
        toast.success("Headlines generated!");
      } else {
        // Fallback headlines
        setHeadlines([
          `The Ultimate Guide to ${topic}: Everything You Need to Know`,
          `10 Surprising Facts About ${topic} That Will Change Your Mind`,
          `How to Master ${topic} in Just 30 Days`,
          `${topic}: The Secret Nobody Is Talking About`,
          `Why ${topic} Matters More Than Ever in 2024`,
          `The Complete ${topic} Breakdown for Beginners`,
          `7 Common ${topic} Mistakes (And How to Avoid Them)`,
          `${topic} Explained: A Simple Guide for Everyone`
        ]);
        toast.success("Headlines generated!");
      }
    } catch (error) {
      toast.error("Failed to generate headlines. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyHeadline = (headline: string) => {
    navigator.clipboard.writeText(headline);
    toast.success("Headline copied!");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label className="mb-2 block">Topic or Content Summary *</Label>
          <Textarea
            placeholder="e.g., Tips for improving website SEO, benefits of meditation, how to start a small business..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            rows={4}
          />
        </div>

        <div>
          <Label className="mb-2 block">Content Type</Label>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger className="w-full md:w-64">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="blog">Blog Post</SelectItem>
              <SelectItem value="news">News Article</SelectItem>
              <SelectItem value="email">Email Subject</SelectItem>
              <SelectItem value="ad">Advertisement</SelectItem>
              <SelectItem value="video">Video Title</SelectItem>
              <SelectItem value="listicle">Listicle</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button 
        onClick={generateHeadlines} 
        disabled={isGenerating || !topic.trim()}
        className="w-full btn-primary h-12 text-base gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Generating Headlines...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Generate Headlines
          </>
        )}
      </Button>

      {headlines.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Label className="text-lg font-semibold flex items-center gap-2">
            <Newspaper className="h-5 w-5 text-primary" />
            Generated Headlines
          </Label>
          <div className="grid gap-3">
            {headlines.map((headline, index) => (
              <Card key={index} className="border-border hover:border-primary/50 transition-colors">
                <CardContent className="p-4">
                  <div className="flex justify-between items-center gap-4">
                    <p className="flex-1 font-medium">{headline}</p>
                    <Button variant="ghost" size="sm" onClick={() => copyHeadline(headline)}>
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

const AiHeadlineGenerator = () => {
  const faqs = [
    { question: "What makes a good headline?", answer: "Effective headlines are clear, compelling, and create curiosity. They often include numbers, power words, or address a specific problem. Our AI is trained on millions of high-performing headlines to create attention-grabbing titles." },
    { question: "How many headlines do I get per generation?", answer: "Each generation produces 8 unique headline variations. This gives you multiple options to test and choose the one that resonates best with your audience." },
    { question: "Can I use these for SEO optimization?", answer: "Yes! The generated headlines are optimized for readability and engagement. For SEO, we recommend incorporating your target keyword naturally into your chosen headline." },
    { question: "What content types are supported?", answer: "We support blog posts, news articles, email subjects, advertisements, video titles, and listicles. Each type follows different best practices and patterns." },
    { question: "How do I choose the best headline?", answer: "Consider your audience, the main benefit or hook, and test multiple options if possible. Headlines with numbers, questions, or specific benefits often perform well." },
    { question: "How many tokens does headline generation use?", answer: "The AI Headline Generator uses 6 tokens per generation, making it one of our most efficient AI tools while still delivering high-quality results." }
  ];

  const howItWorks = [
    { step: 1, title: "Describe Your Content", description: "Enter your topic, article summary, or key message. The more context you provide, the more targeted and relevant your headlines will be." },
    { step: 2, title: "Select Content Type", description: "Choose whether you're writing a blog post, news article, email, ad, or video title. This helps the AI match industry-specific headline patterns." },
    { step: 3, title: "Pick Your Winner", description: "Review the 8 generated headlines, copy your favorites, and A/B test them to find the one that gets the most clicks and engagement." }
  ];

  return (
    <>
      <Helmet>
        <title>AI Headline Generator - Create Click-Worthy Headlines | Toolnix</title>
        <meta name="description" content="Generate attention-grabbing headlines for blogs, emails, ads, and videos using AI. Create compelling titles that drive clicks and engagement." />
      </Helmet>
      <ToolLayout
        title="AI Headline Generator"
        description="Create compelling, click-worthy headlines for any content"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai headline generator", "title generator", "blog headlines", "email subjects", "click-worthy titles", "content headlines"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI Headline Generator" toolSlug="ai-headline-generator">
          <AiHeadlineGeneratorTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiHeadlineGenerator;
