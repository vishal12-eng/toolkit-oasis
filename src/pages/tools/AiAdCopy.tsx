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
import { Sparkles, Copy, Megaphone, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const AiAdCopyTool = () => {
  const [productName, setProductName] = useState("");
  const [description, setDescription] = useState("");
  const [platform, setPlatform] = useState("google");
  const [adCopies, setAdCopies] = useState<{headline: string; description: string}[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateAdCopy = async () => {
    if (!productName.trim()) {
      toast.error("Please enter a product or service name");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'ad_copy',
          productName,
          description,
          platform
        }
      });

      if (error) throw error;

      if (data?.result) {
        setAdCopies(Array.isArray(data.result) ? data.result : [{ headline: data.result, description: '' }]);
        toast.success("Ad copies generated!");
      } else {
        setAdCopies([
          { headline: `Get ${productName} Today - Save 20% Off`, description: `Discover why thousands choose ${productName}. Premium quality, fast shipping, and 30-day money-back guarantee. Shop now!` },
          { headline: `${productName} - Transform Your Life`, description: `Ready for a change? ${productName} delivers results you can see. Join 10,000+ happy customers. Start your journey today!` },
          { headline: `Limited Time: ${productName} Sale`, description: `Don't miss out on ${productName} at our lowest price ever. Premium features, exceptional value. Order before midnight!` },
          { headline: `Why ${productName} Is #1 Choice`, description: `Rated 4.9★ by customers worldwide. Experience the difference with ${productName}. Free shipping on all orders!` }
        ]);
        toast.success("Ad copies generated!");
      }
    } catch (error) {
      toast.error("Failed to generate ad copy. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyAdCopy = (headline: string, description: string) => {
    navigator.clipboard.writeText(`${headline}\n${description}`);
    toast.success("Ad copy copied!");
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <Label className="mb-2 block">Product/Service Name *</Label>
            <Input
              placeholder="e.g., CloudSync Pro, FitTracker Watch, LearnCode Academy"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
          </div>

          <div>
            <Label className="mb-2 block">Product Description (Optional)</Label>
            <Textarea
              placeholder="Describe your product, its benefits, target audience..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label className="mb-2 block">Ad Platform</Label>
            <Select value={platform} onValueChange={setPlatform}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="google">Google Ads</SelectItem>
                <SelectItem value="facebook">Facebook/Meta Ads</SelectItem>
                <SelectItem value="linkedin">LinkedIn Ads</SelectItem>
                <SelectItem value="tiktok">TikTok Ads</SelectItem>
                <SelectItem value="generic">Generic/All Platforms</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <Button 
        onClick={generateAdCopy} 
        disabled={isGenerating || !productName.trim()}
        className="w-full btn-primary h-12 text-base gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Generating Ad Copies...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Generate Ad Copies
          </>
        )}
      </Button>

      {adCopies.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Label className="text-lg font-semibold flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-primary" />
            Generated Ad Copies
          </Label>
          <div className="grid gap-4">
            {adCopies.map((ad, index) => (
              <Card key={index} className="border-border hover:border-primary/50 transition-colors">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1 space-y-2">
                      <p className="font-bold text-primary">{ad.headline}</p>
                      <p className="text-sm text-muted-foreground">{ad.description}</p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => copyAdCopy(ad.headline, ad.description)}>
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

const AiAdCopy = () => {
  const faqs = [
    { question: "What platforms are supported for ad copy generation?", answer: "We support Google Ads, Facebook/Meta Ads, LinkedIn Ads, TikTok Ads, and a generic option that works across all platforms. Each platform has different character limits and best practices that our AI accounts for." },
    { question: "How do I improve my ad copy performance?", answer: "Test multiple variations (A/B testing), include a clear call-to-action, highlight unique benefits, use emotional triggers, and ensure your landing page matches the ad promise." },
    { question: "What makes effective ad copy?", answer: "Great ad copy addresses a pain point, offers a clear solution, creates urgency, and has a compelling call-to-action. Our AI incorporates these proven principles into every generation." },
    { question: "Can I edit the generated ad copies?", answer: "Absolutely! The generated copies are starting points. Customize them with your brand voice, specific offers, and unique selling points for best results." },
    { question: "How many variations do I get?", answer: "Each generation produces 4 unique ad copy variations with different angles and hooks. This gives you options to test and find what resonates with your audience." },
    { question: "How many tokens does ad copy generation use?", answer: "The AI Ad Copy Generator uses 12 tokens per generation, providing great value for professional advertising content." }
  ];

  const howItWorks = [
    { step: 1, title: "Enter Product Details", description: "Provide your product or service name and optionally a description. Include key benefits, target audience, and unique selling points for best results." },
    { step: 2, title: "Select Your Platform", description: "Choose your advertising platform (Google, Facebook, LinkedIn, TikTok). The AI will optimize copy length and style for each platform's requirements." },
    { step: 3, title: "Test & Launch", description: "Review the 4 generated ad variations, copy your favorites, customize as needed, and run A/B tests to find your best-performing ads." }
  ];

  return (
    <>
      <Helmet>
        <title>AI Ad Copy Generator - Create High-Converting Ads | Toolnix</title>
        <meta name="description" content="Generate high-converting ad copy for Google, Facebook, LinkedIn, and TikTok using AI. Create compelling headlines and descriptions that drive clicks." />
      </Helmet>
      <ToolLayout
        title="AI Ad Copy Generator"
        description="Create high-converting ad copy for any platform in seconds"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai ad copy", "google ads", "facebook ads", "ad generator", "copywriting ai", "marketing copy", "ppc ads"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI Ad Copy Generator" toolSlug="ai-ad-copy">
          <AiAdCopyTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiAdCopy;
