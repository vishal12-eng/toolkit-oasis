import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Loader2, Copy, Hash } from "lucide-react";

const platforms = [
  { id: "instagram", name: "Instagram", maxTags: 30 },
  { id: "twitter", name: "Twitter/X", maxTags: 5 },
  { id: "tiktok", name: "TikTok", maxTags: 8 },
  { id: "linkedin", name: "LinkedIn", maxTags: 5 },
  { id: "youtube", name: "YouTube", maxTags: 15 },
];

const AiHashtagGenerator = () => {
  const [content, setContent] = useState("");
  const [platform, setPlatform] = useState("instagram");
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleGenerate = async () => {
    if (!content.trim()) {
      toast.error("Please describe your content");
      return;
    }

    setIsProcessing(true);
    try {
      const platformData = platforms.find(p => p.id === platform);

      const { data, error } = await supabase.functions.invoke("ai-process", {
        body: {
          type: "hashtag-generator",
          prompt: `Generate ${platformData?.maxTags || 10} relevant hashtags for ${platformData?.name} based on the following content description. 
          
Return ONLY the hashtags, one per line, starting with #. Mix popular and niche hashtags for best reach.

Content: ${content}`,
        },
      });

      if (error) throw error;

      const tags = data.result
        .split(/\n/)
        .map((tag: string) => tag.trim())
        .filter((tag: string) => tag.startsWith("#"));
      
      setHashtags(tags);
      toast.success("Hashtags generated successfully!");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to generate hashtags. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopyAll = () => {
    navigator.clipboard.writeText(hashtags.join(" "));
    toast.success("All hashtags copied!");
  };

  const handleCopyOne = (tag: string) => {
    navigator.clipboard.writeText(tag);
    toast.success(`${tag} copied!`);
  };

  return (
    <>
      <Helmet>
        <title>AI Hashtag Generator | Toolnix</title>
        <meta name="description" content="Generate trending hashtags for social media using AI" />
      </Helmet>
      <ToolLayout
        title="AI Hashtag Generator"
        description="Generate relevant, trending hashtags for your social media posts using AI"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai", "hashtag", "social media", "instagram", "tiktok"]}
        faqs={[
          { question: "Which platforms are supported?", answer: "Instagram, Twitter/X, TikTok, LinkedIn, and YouTube." },
          { question: "How many hashtags are generated?", answer: "The number varies by platform to match best practices." },
        ]}
        howItWorks={[
          { step: 1, title: "Describe Content", description: "Tell us what your post is about" },
          { step: 2, title: "Select Platform", description: "Choose your target platform" },
          { step: 3, title: "Get Hashtags", description: "Copy and use the generated hashtags" },
        ]}
      >
        <PremiumGate toolName="AI Hashtag Generator" toolSlug="ai-hashtag-generator">
          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Platform</label>
                <Select value={platform} onValueChange={setPlatform}>
                  <SelectTrigger className="bg-background/50 border-border/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {platforms.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name} (up to {p.maxTags} tags)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Content Description</label>
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Describe your post content, topic, niche..."
                  className="min-h-[200px] bg-background/50 border-border/50 focus:border-primary/50"
                />
              </div>

              <Button
                onClick={handleGenerate}
                disabled={isProcessing || !content.trim()}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Hash className="w-4 h-4 mr-2" />
                    Generate Hashtags
                  </>
                )}
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground/80">Generated Hashtags</label>
                {hashtags.length > 0 && (
                  <Button variant="outline" size="sm" onClick={handleCopyAll}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy All
                  </Button>
                )}
              </div>
              <div className="min-h-[250px] p-4 rounded-lg bg-background/50 border border-border/50">
                {hashtags.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {hashtags.map((tag, i) => (
                      <button
                        key={i}
                        onClick={() => handleCopyOne(tag)}
                        className="px-3 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-sm font-medium"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground italic">Hashtags will appear here. Click any to copy.</p>
                )}
              </div>
              {hashtags.length > 0 && (
                <p className="text-sm text-muted-foreground">{hashtags.length} hashtags generated</p>
              )}
            </motion.div>
          </div>
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiHashtagGenerator;
