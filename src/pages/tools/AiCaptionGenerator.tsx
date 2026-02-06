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
import { Sparkles, Copy, Instagram, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const AiCaptionGeneratorTool = () => {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("instagram");
  const [mood, setMood] = useState("engaging");
  const [captions, setCaptions] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateCaptions = async () => {
    if (!topic.trim()) {
      toast.error("Please describe your post or image");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'caption_generation',
          topic,
          platform,
          mood
        }
      });

      if (error) throw error;

      if (data?.result) {
        setCaptions(Array.isArray(data.result) ? data.result : [data.result]);
        toast.success("Captions generated!");
      } else {
        // Fallback captions
        setCaptions([
          `✨ ${topic} - Living my best life! #${platform} #lifestyle #motivation`,
          `🔥 When ${topic} hits different. Drop a comment if you relate! 👇`,
          `📸 Captured this moment: ${topic}. What do you think? #authentic #real`,
          `💫 ${topic} vibes only. Tag someone who needs to see this! #inspiration`,
          `🌟 Another day, another ${topic} moment. Never stop chasing your dreams! #goals`
        ]);
        toast.success("Captions generated!");
      }
    } catch (error) {
      toast.error("Failed to generate captions. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyCaption = (caption: string) => {
    navigator.clipboard.writeText(caption);
    toast.success("Caption copied!");
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <Label className="mb-2 block">Describe Your Post/Image *</Label>
            <Textarea
              placeholder="e.g., Beach sunset vacation photo, cozy coffee shop morning, workout selfie at the gym..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              rows={4}
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label className="mb-2 block">Platform</Label>
            <Select value={platform} onValueChange={setPlatform}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="tiktok">TikTok</SelectItem>
                <SelectItem value="twitter">Twitter/X</SelectItem>
                <SelectItem value="linkedin">LinkedIn</SelectItem>
                <SelectItem value="facebook">Facebook</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="mb-2 block">Caption Mood</Label>
            <Select value={mood} onValueChange={setMood}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="engaging">Engaging</SelectItem>
                <SelectItem value="funny">Funny</SelectItem>
                <SelectItem value="inspirational">Inspirational</SelectItem>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="casual">Casual</SelectItem>
                <SelectItem value="aesthetic">Aesthetic</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <Button 
        onClick={generateCaptions} 
        disabled={isGenerating || !topic.trim()}
        className="w-full btn-primary h-12 text-base gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Generating Captions...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Generate Captions
          </>
        )}
      </Button>

      {captions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Label className="text-lg font-semibold flex items-center gap-2">
            <Instagram className="h-5 w-5 text-primary" />
            Generated Captions
          </Label>
          <div className="grid gap-4">
            {captions.map((caption, index) => (
              <Card key={index} className="border-border hover:border-primary/50 transition-colors">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start gap-4">
                    <p className="flex-1 text-sm">{caption}</p>
                    <Button variant="ghost" size="sm" onClick={() => copyCaption(caption)}>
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

const AiCaptionGenerator = () => {
  const faqs = [
    { question: "What platforms are supported for caption generation?", answer: "We support Instagram, TikTok, Twitter/X, LinkedIn, and Facebook. Each platform has different character limits and audience expectations, so our AI tailors captions accordingly." },
    { question: "How many captions do I get per generation?", answer: "Each generation produces 5 unique captions with different styles and approaches. You can copy any caption and modify it to perfectly match your voice." },
    { question: "Can I use these captions commercially?", answer: "Yes! All generated captions are yours to use however you like - personal posts, brand content, client work, or any other purpose." },
    { question: "Does the AI include hashtags automatically?", answer: "Yes, the AI automatically includes relevant hashtags based on your content and selected platform. You can always add, remove, or modify them as needed." },
    { question: "How many tokens does this tool consume?", answer: "The AI Caption Generator uses 8 tokens per generation. This is optimized for quick, efficient caption creation while maintaining quality." },
    { question: "Can I generate captions for multiple images at once?", answer: "Currently, the tool generates captions for one post at a time. For best results, describe each unique post separately to get the most relevant captions." }
  ];

  const howItWorks = [
    { step: 1, title: "Describe Your Content", description: "Tell the AI about your photo, video, or post. Be specific about the setting, mood, or message you want to convey for better results." },
    { step: 2, title: "Select Platform & Mood", description: "Choose your target social media platform and the mood/vibe you want. This helps the AI craft captions that resonate with your specific audience." },
    { step: 3, title: "Copy Your Favorites", description: "Review the 5 generated captions, copy the ones you like best, and customize them to add your personal touch before posting." }
  ];

  return (
    <>
      <Helmet>
        <title>AI Caption Generator - Create Engaging Social Media Captions | Toolnix</title>
        <meta name="description" content="Generate engaging social media captions for Instagram, TikTok, Twitter and more. AI-powered caption creation for better engagement." />
      </Helmet>
      <ToolLayout
        title="AI Caption Generator"
        description="Create engaging captions for social media posts in seconds"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai caption generator", "instagram captions", "social media captions", "tiktok captions", "engagement", "content creation"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI Caption Generator" toolSlug="ai-caption-generator">
          <AiCaptionGeneratorTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiCaptionGenerator;
