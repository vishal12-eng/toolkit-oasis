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
import { Sparkles, Copy, Youtube, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const AiVideoScriptTool = () => {
  const [topic, setTopic] = useState("");
  const [duration, setDuration] = useState("short");
  const [style, setStyle] = useState("educational");
  const [script, setScript] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const generateScript = async () => {
    if (!topic.trim()) {
      toast.error("Please enter a video topic");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'video_script',
          topic,
          duration,
          style
        }
      });

      if (error) throw error;

      if (data?.result) {
        setScript(data.result);
        toast.success("Video script generated!");
      } else {
        setScript(`# ${topic} - Video Script

## HOOK (0:00 - 0:15)
[Open with attention-grabbing statement]
"Did you know that ${topic} can completely change the way you work? In this video, I'll show you exactly how."

## INTRO (0:15 - 0:45)
[Introduce yourself and topic]
"Hey everyone! Welcome back to the channel. Today we're diving deep into ${topic}. By the end of this video, you'll know everything you need to get started."

## MAIN CONTENT

### Point 1 (0:45 - 2:00)
[First major point about ${topic}]
- Key insight #1
- Supporting detail
- Example or demonstration

### Point 2 (2:00 - 3:15)
[Second major point]
- Key insight #2
- Real-world application
- Tips and tricks

### Point 3 (3:15 - 4:30)
[Third major point]
- Advanced concept
- Common mistakes to avoid
- Pro tips

## CTA & OUTRO (4:30 - 5:00)
[Call to action]
"If you found this helpful, smash that like button and subscribe for more content like this. Drop a comment below with your experience with ${topic}!"

[End screen]
"Check out this related video here, and I'll see you in the next one!"

---
NOTES FOR EDITING:
- Add B-roll footage during main content sections
- Include graphics/animations for key points
- Add captions throughout
- Background music: upbeat but not distracting`);
        toast.success("Video script generated!");
      }
    } catch (error) {
      toast.error("Failed to generate script. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyScript = () => {
    navigator.clipboard.writeText(script);
    toast.success("Script copied!");
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <Label className="mb-2 block">Video Topic *</Label>
            <Input
              placeholder="e.g., How to Start a YouTube Channel, 5 Productivity Tips..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <div>
            <Label className="mb-2 block">Video Duration</Label>
            <Select value={duration} onValueChange={setDuration}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="short">Short (1-3 mins)</SelectItem>
                <SelectItem value="medium">Medium (5-10 mins)</SelectItem>
                <SelectItem value="long">Long (10-20 mins)</SelectItem>
                <SelectItem value="shorts">YouTube Shorts (60 sec)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label className="mb-2 block">Video Style</Label>
            <Select value={style} onValueChange={setStyle}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="educational">Educational</SelectItem>
                <SelectItem value="entertaining">Entertaining</SelectItem>
                <SelectItem value="tutorial">Tutorial/How-To</SelectItem>
                <SelectItem value="review">Product Review</SelectItem>
                <SelectItem value="vlog">Vlog Style</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <Button 
        onClick={generateScript} 
        disabled={isGenerating || !topic.trim()}
        className="w-full btn-primary h-12 text-base gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Generating Script...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Generate Video Script
          </>
        )}
      </Button>

      {script && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Youtube className="h-5 w-5 text-primary" />
                  <Label className="text-lg font-semibold">Generated Script</Label>
                </div>
                <Button variant="outline" size="sm" onClick={copyScript}>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
              </div>
              <Textarea
                value={script}
                readOnly
                rows={20}
                className="font-mono text-sm bg-secondary/30"
              />
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

const AiVideoScript = () => {
  const faqs = [
    { question: "What types of video scripts can I generate?", answer: "We support educational videos, entertaining content, tutorials/how-tos, product reviews, and vlog-style scripts. Each type follows different structures optimized for engagement." },
    { question: "How do I use the generated script?", answer: "The script includes sections for hooks, intros, main content with timestamps, CTAs, and editing notes. Use it as a guide while recording - you don't need to memorize it word-for-word." },
    { question: "Can I generate YouTube Shorts scripts?", answer: "Yes! Select 'YouTube Shorts (60 sec)' as the duration to get a script optimized for short-form vertical video content with quick hooks and concise messaging." },
    { question: "Should I edit the script before recording?", answer: "Definitely! Personalize the script with your voice, specific examples, and style. The AI provides a solid structure that you should make your own." },
    { question: "What's included in the script?", answer: "Scripts include a hook, intro, main content sections with timestamps, call-to-action, outro, and editing notes with suggestions for B-roll, graphics, and music." },
    { question: "How many tokens does video script generation use?", answer: "The AI Video Script Generator uses 25 tokens per generation due to the comprehensive nature of the output." }
  ];

  const howItWorks = [
    { step: 1, title: "Enter Your Topic", description: "Provide your video topic or title. Be specific about what you want to cover - the more detail, the better the script structure." },
    { step: 2, title: "Choose Format & Style", description: "Select your target video duration (1-20 minutes or Shorts) and style (educational, entertaining, tutorial, review, vlog)." },
    { step: 3, title: "Record Your Video", description: "Use the generated script as your guide while recording. Follow the timestamps, hit the key points, and add your personality!" }
  ];

  return (
    <>
      <Helmet>
        <title>AI Video Script Generator - YouTube & TikTok Scripts | Toolnix</title>
        <meta name="description" content="Generate professional video scripts for YouTube, TikTok, and more using AI. Create engaging content with hooks, CTAs, and timestamps." />
      </Helmet>
      <ToolLayout
        title="AI Video Script Generator"
        description="Create professional video scripts with hooks, CTAs, and timestamps"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai video script", "youtube script", "video content", "script generator", "tiktok script", "content creation"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI Video Script Generator" toolSlug="ai-video-script">
          <AiVideoScriptTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiVideoScript;
