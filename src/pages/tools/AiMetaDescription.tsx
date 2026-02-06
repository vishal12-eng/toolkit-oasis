import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Sparkles, Copy, Search, Loader2, CheckCircle, XCircle } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const AiMetaDescriptionTool = () => {
  const [pageTitle, setPageTitle] = useState("");
  const [pageContent, setPageContent] = useState("");
  const [keyword, setKeyword] = useState("");
  const [descriptions, setDescriptions] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateDescriptions = async () => {
    if (!pageTitle.trim()) {
      toast.error("Please enter a page title");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'meta_description',
          pageTitle,
          pageContent,
          keyword
        }
      });

      if (error) throw error;

      if (data?.result) {
        setDescriptions(Array.isArray(data.result) ? data.result : [data.result]);
        toast.success("Meta descriptions generated!");
      } else {
        setDescriptions([
          `Discover everything about ${pageTitle}. ${keyword ? `Learn ${keyword} tips, ` : ''}best practices, and expert insights. Click to get started today!`,
          `Looking for ${pageTitle.toLowerCase()} information? Get comprehensive guides, ${keyword || 'expert advice'}, and actionable tips. Start here.`,
          `${pageTitle} made simple. Find ${keyword ? `${keyword} solutions, ` : ''}step-by-step guides, and proven strategies. Your complete resource.`,
          `Master ${pageTitle.toLowerCase()} with our expert guide. ${keyword ? `Featuring ${keyword}, ` : ''}practical tips, and real-world examples.`
        ]);
        toast.success("Meta descriptions generated!");
      }
    } catch (error) {
      toast.error("Failed to generate descriptions. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const getCharCount = (text: string) => text.length;
  const isOptimalLength = (text: string) => text.length >= 120 && text.length <= 160;

  const copyDescription = (description: string) => {
    navigator.clipboard.writeText(description);
    toast.success("Meta description copied!");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label className="mb-2 block">Page Title *</Label>
          <Input
            placeholder="e.g., How to Start a Successful Blog in 2024"
            value={pageTitle}
            onChange={(e) => setPageTitle(e.target.value)}
          />
        </div>

        <div>
          <Label className="mb-2 block">Target Keyword (Optional)</Label>
          <Input
            placeholder="e.g., start a blog, blogging tips"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>

        <div>
          <Label className="mb-2 block">Page Content Summary (Optional)</Label>
          <Textarea
            placeholder="Brief summary of what the page is about..."
            value={pageContent}
            onChange={(e) => setPageContent(e.target.value)}
            rows={3}
          />
        </div>
      </div>

      <Button 
        onClick={generateDescriptions} 
        disabled={isGenerating || !pageTitle.trim()}
        className="w-full btn-primary h-12 text-base gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Generating Descriptions...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Generate Meta Descriptions
          </>
        )}
      </Button>

      {descriptions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Label className="text-lg font-semibold flex items-center gap-2">
            <Search className="h-5 w-5 text-primary" />
            Generated Meta Descriptions
          </Label>
          <div className="grid gap-4">
            {descriptions.map((description, index) => (
              <Card key={index} className={`border-border hover:border-primary/50 transition-colors ${isOptimalLength(description) ? 'border-l-4 border-l-green-500' : 'border-l-4 border-l-yellow-500'}`}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <p className="flex-1 text-sm">{description}</p>
                    <Button variant="ghost" size="sm" onClick={() => copyDescription(description)}>
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    {isOptimalLength(description) ? (
                      <span className="flex items-center gap-1 text-green-500">
                        <CheckCircle className="h-3 w-3" />
                        {getCharCount(description)} characters (optimal)
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-yellow-500">
                        <XCircle className="h-3 w-3" />
                        {getCharCount(description)} characters ({description.length < 120 ? 'too short' : 'too long'})
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            💡 Optimal meta description length is 120-160 characters. Green border indicates optimal length.
          </p>
        </motion.div>
      )}
    </div>
  );
};

const AiMetaDescription = () => {
  const faqs = [
    { question: "What is the ideal meta description length?", answer: "Google typically displays 120-160 characters in search results. Our tool indicates optimal length with a green border and shows warnings for descriptions that are too short or too long." },
    { question: "How important are meta descriptions for SEO?", answer: "While meta descriptions don't directly affect rankings, they significantly impact click-through rates (CTR). A compelling description can increase organic traffic by 5-10%." },
    { question: "Should I include keywords in the meta description?", answer: "Yes, including your target keyword is recommended. Google bolds matching search terms in descriptions, making them more noticeable and relevant to searchers." },
    { question: "How do I write a compelling meta description?", answer: "Include your main keyword, highlight unique value or benefits, add a call-to-action, and keep it within the optimal length. Our AI handles all these elements automatically." },
    { question: "Can I use the same meta description for multiple pages?", answer: "No, each page should have a unique meta description. Duplicate descriptions can confuse search engines and reduce your overall SEO effectiveness." },
    { question: "How many tokens does this tool use?", answer: "The AI Meta Description Generator uses 6 tokens per generation, making it very efficient for SEO optimization tasks." }
  ];

  const howItWorks = [
    { step: 1, title: "Enter Page Details", description: "Provide your page title, target keyword, and optionally a content summary. This context helps the AI create relevant, SEO-optimized descriptions." },
    { step: 2, title: "Generate Descriptions", description: "Click generate to create 4 unique meta description variations. Each is crafted to attract clicks while incorporating your keyword naturally." },
    { step: 3, title: "Choose & Implement", description: "Select the description with optimal length (indicated by green border), copy it, and add it to your page's HTML meta tags or CMS." }
  ];

  return (
    <>
      <Helmet>
        <title>AI Meta Description Generator - SEO-Optimized Descriptions | Toolnix</title>
        <meta name="description" content="Generate compelling, SEO-optimized meta descriptions using AI. Improve your click-through rates with perfectly crafted page descriptions." />
      </Helmet>
      <ToolLayout
        title="AI Meta Description Generator"
        description="Create SEO-optimized meta descriptions that boost click-through rates"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai meta description", "seo meta tags", "description generator", "search snippet", "meta description writer", "seo optimization"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI Meta Description Generator" toolSlug="ai-meta-description">
          <AiMetaDescriptionTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiMetaDescription;
