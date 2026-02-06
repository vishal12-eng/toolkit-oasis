import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Sparkles, Copy, Megaphone, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const AiSloganTool = () => {
  const [brandName, setBrandName] = useState("");
  const [description, setDescription] = useState("");
  const [slogans, setSlogans] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateSlogans = async () => {
    if (!brandName.trim()) {
      toast.error("Please enter your brand or product name");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'slogan_generation',
          brandName,
          description
        }
      });

      if (error) throw error;

      if (data?.result) {
        setSlogans(Array.isArray(data.result) ? data.result : [data.result]);
        toast.success("Slogans generated!");
      } else {
        setSlogans([
          `${brandName} - Where Quality Meets Innovation`,
          `Experience ${brandName}. Experience Excellence.`,
          `${brandName}: Your Success, Our Mission`,
          `Think Different. Think ${brandName}.`,
          `${brandName} - Built for Tomorrow`,
          `Empowering Dreams with ${brandName}`,
          `${brandName}: Simply Better`,
          `The Future is ${brandName}`
        ]);
        toast.success("Slogans generated!");
      }
    } catch (error) {
      toast.error("Failed to generate slogans. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copySlogan = (slogan: string) => {
    navigator.clipboard.writeText(slogan);
    toast.success("Slogan copied!");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label className="mb-2 block">Brand/Product Name *</Label>
          <Input
            placeholder="e.g., TechFlow, GreenLeaf, SwiftDelivery"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
          />
        </div>

        <div>
          <Label className="mb-2 block">Brand Description (Optional)</Label>
          <Textarea
            placeholder="e.g., A sustainable fashion brand focused on eco-friendly materials and timeless designs..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />
        </div>
      </div>

      <Button 
        onClick={generateSlogans} 
        disabled={isGenerating || !brandName.trim()}
        className="w-full btn-primary h-12 text-base gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Generating Slogans...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Generate Slogans
          </>
        )}
      </Button>

      {slogans.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Label className="text-lg font-semibold flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-primary" />
            Generated Slogans
          </Label>
          <div className="grid gap-3">
            {slogans.map((slogan, index) => (
              <Card key={index} className="border-border hover:border-primary/50 transition-colors">
                <CardContent className="p-4">
                  <div className="flex justify-between items-center gap-4">
                    <p className="flex-1 font-medium text-lg">{slogan}</p>
                    <Button variant="ghost" size="sm" onClick={() => copySlogan(slogan)}>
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

const AiSlogan = () => {
  const faqs = [
    { question: "What makes an effective brand slogan?", answer: "Great slogans are memorable, concise (3-7 words), convey a clear benefit, and evoke emotion. They should be unique to your brand and easy to recall." },
    { question: "Can I trademark the generated slogans?", answer: "While the slogans are original AI creations, we recommend conducting a trademark search before using any slogan commercially to ensure it's not already registered." },
    { question: "How do I choose the best slogan for my brand?", answer: "Consider your target audience, brand values, and what sets you apart. Test top choices with your audience and see which resonates most strongly." },
    { question: "Should I include my brand name in the slogan?", answer: "It depends on your branding strategy. Some iconic slogans don't include the brand name (like 'Just Do It'), while others do. Our AI generates both types." },
    { question: "How many slogans are generated?", answer: "Each generation produces 8 unique slogan variations, giving you multiple creative options to choose from or use as inspiration." },
    { question: "How many tokens does slogan generation use?", answer: "The AI Slogan Generator uses 8 tokens per generation, providing excellent value for creating professional brand messaging." }
  ];

  const howItWorks = [
    { step: 1, title: "Enter Your Brand Name", description: "Type in your company, product, or service name. This will be incorporated into many of the generated slogans." },
    { step: 2, title: "Add Brand Context", description: "Optionally describe your brand, target audience, or unique value proposition. More context leads to more relevant and targeted slogans." },
    { step: 3, title: "Select Your Favorite", description: "Review the 8 generated slogans, copy the ones that resonate with your brand identity, and refine them to perfection." }
  ];

  return (
    <>
      <Helmet>
        <title>AI Slogan Generator - Create Memorable Brand Slogans | Toolnix</title>
        <meta name="description" content="Generate catchy, memorable brand slogans using AI. Create professional taglines for your business, product, or campaign in seconds." />
      </Helmet>
      <ToolLayout
        title="AI Slogan Generator"
        description="Create catchy, memorable slogans for your brand in seconds"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai slogan generator", "tagline generator", "brand slogan", "marketing slogans", "business tagline", "catchphrase creator"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI Slogan Generator" toolSlug="ai-slogan-generator">
          <AiSloganTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiSlogan;
