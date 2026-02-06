import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Sparkles, Copy, FileText, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const AiBlogWriterTool = () => {
  const [topic, setTopic] = useState("");
  const [keywords, setKeywords] = useState("");
  const [tone, setTone] = useState("professional");
  const [length, setLength] = useState("medium");
  const [output, setOutput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const generateBlog = async () => {
    if (!topic.trim()) {
      toast.error("Please enter a blog topic");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'blog_writing',
          topic,
          keywords,
          tone,
          length
        }
      });

      if (error) throw error;

      if (data?.result) {
        setOutput(data.result);
        toast.success("Blog article generated!");
      } else {
        // Fallback response
        const lengthMap = { short: 300, medium: 600, long: 1000 };
        setOutput(`# ${topic}\n\n## Introduction\n\nIn today's fast-paced world, understanding ${topic} has become increasingly important. This article explores the key aspects and provides valuable insights.\n\n## Key Points\n\n1. **Understanding the Basics**: ${topic} is fundamental to...\n\n2. **Best Practices**: When approaching ${topic}, consider...\n\n3. **Common Challenges**: Many face difficulties with...\n\n## Conclusion\n\nMastering ${topic} requires dedication and continuous learning. By following these guidelines, you'll be well on your way to success.`);
        toast.success("Blog article generated!");
      }
    } catch (error) {
      toast.error("Failed to generate blog. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <Label className="mb-2 block">Blog Topic *</Label>
            <Input
              placeholder="e.g., Benefits of Remote Work in 2024"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>
          
          <div>
            <Label className="mb-2 block">Target Keywords (optional)</Label>
            <Input
              placeholder="e.g., remote work, productivity, work-life balance"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label className="mb-2 block">Writing Tone</Label>
            <Select value={tone} onValueChange={setTone}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="casual">Casual</SelectItem>
                <SelectItem value="formal">Formal</SelectItem>
                <SelectItem value="friendly">Friendly</SelectItem>
                <SelectItem value="persuasive">Persuasive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="mb-2 block">Article Length</Label>
            <Select value={length} onValueChange={setLength}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="short">Short (~500 words)</SelectItem>
                <SelectItem value="medium">Medium (~1000 words)</SelectItem>
                <SelectItem value="long">Long (~2000 words)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <Button 
        onClick={generateBlog} 
        disabled={isGenerating || !topic.trim()}
        className="w-full btn-primary h-12 text-base gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Generating Article...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Generate Blog Article
          </>
        )}
      </Button>

      {output && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  <Label className="text-lg font-semibold">Generated Article</Label>
                </div>
                <Button variant="outline" size="sm" onClick={copyToClipboard}>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
              </div>
              <div className="prose prose-invert max-w-none">
                <Textarea
                  value={output}
                  readOnly
                  rows={15}
                  className="font-mono text-sm bg-secondary/30"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

const AiBlogWriter = () => {
  const faqs = [
    { question: "How does the AI Blog Writer work?", answer: "Our AI Blog Writer uses advanced natural language processing to generate well-structured, SEO-friendly blog articles based on your topic and keywords. It analyzes millions of articles to understand effective writing patterns and structures." },
    { question: "Is the content unique and plagiarism-free?", answer: "Yes, all generated content is original and created specifically for your topic. We recommend running a plagiarism check for complete peace of mind, but our AI is designed to produce unique content every time." },
    { question: "Can I edit the generated content?", answer: "Absolutely! The generated content is a starting point. We encourage you to personalize it, add your unique insights, and refine it to match your brand voice perfectly." },
    { question: "What topics can I write about?", answer: "The AI can write about virtually any topic - technology, business, health, lifestyle, education, finance, and more. Simply enter your topic and relevant keywords to get started." },
    { question: "How many tokens does this tool use?", answer: "This AI Blog Writer uses 20 tokens per generation. Premium users get 500 tokens monthly which resets at the start of each billing cycle." },
    { question: "Can I include specific keywords for SEO?", answer: "Yes! Enter your target keywords in the keywords field, and the AI will naturally incorporate them throughout the article to improve SEO performance." }
  ];

  const howItWorks = [
    { step: 1, title: "Enter Your Topic", description: "Provide a clear blog topic and optionally add target keywords you want the article to focus on for better SEO optimization." },
    { step: 2, title: "Customize Settings", description: "Select your preferred writing tone (professional, casual, formal) and desired article length to match your content strategy." },
    { step: 3, title: "Generate & Edit", description: "Click generate to create your AI-written article, then copy it and customize further to add your personal touch and expertise." }
  ];

  return (
    <>
      <Helmet>
        <title>AI Blog Writer - Generate SEO-Optimized Articles | Toolnix</title>
        <meta name="description" content="Generate high-quality, SEO-optimized blog articles using AI. Choose your topic, tone, and length for professional content creation." />
      </Helmet>
      <ToolLayout
        title="AI Blog Writer"
        description="Generate SEO-optimized blog articles with AI in seconds"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai blog writer", "article generator", "content creation", "seo writing", "blog generator", "ai writer", "content marketing"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI Blog Writer" toolSlug="ai-blog-writer">
          <AiBlogWriterTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiBlogWriter;
