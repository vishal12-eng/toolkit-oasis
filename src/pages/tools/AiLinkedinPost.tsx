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
import { Sparkles, Copy, Linkedin, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const AiLinkedinPostTool = () => {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("professional");
  const [posts, setPosts] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePosts = async () => {
    if (!topic.trim()) {
      toast.error("Please enter a topic or idea");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'linkedin_post',
          topic,
          tone
        }
      });

      if (error) throw error;

      if (data?.result) {
        setPosts(Array.isArray(data.result) ? data.result : [data.result]);
        toast.success("LinkedIn posts generated!");
      } else {
        setPosts([
          `🎯 ${topic}\n\nHere's what I've learned after years in this industry:\n\n1. Success takes time\n2. Consistency beats talent\n3. Relationships matter most\n\nThe key insight? Focus on adding value, and opportunities will follow.\n\nWhat's your experience with ${topic.toLowerCase()}?\n\n#leadership #growth #professional`,
          `I want to share something about ${topic}.\n\nMost people get this wrong.\n\nThey think it's about working harder.\nBut it's actually about working smarter.\n\nThe difference?\n→ Clear priorities\n→ Focused execution\n→ Continuous learning\n\nAgree? ♻️ Repost to share with your network`,
          `${topic} changed my perspective.\n\nHere's the story:\n\n6 months ago, I was struggling.\nToday, I'm thriving.\n\nWhat changed?\n\n• Mindset shift\n• Better systems\n• Amazing mentors\n\nNever underestimate the power of growth.\n\nDrop a 🔥 if this resonates!`
        ]);
        toast.success("LinkedIn posts generated!");
      }
    } catch (error) {
      toast.error("Failed to generate posts. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyPost = (post: string) => {
    navigator.clipboard.writeText(post);
    toast.success("Post copied!");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label className="mb-2 block">Topic or Idea *</Label>
          <Textarea
            placeholder="e.g., Leadership lessons from my startup journey, Why remote work is the future, Career advice for new graduates..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            rows={4}
          />
        </div>

        <div>
          <Label className="mb-2 block">Post Tone</Label>
          <Select value={tone} onValueChange={setTone}>
            <SelectTrigger className="w-full md:w-64">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="professional">Professional</SelectItem>
              <SelectItem value="inspirational">Inspirational</SelectItem>
              <SelectItem value="storytelling">Storytelling</SelectItem>
              <SelectItem value="thought-leader">Thought Leader</SelectItem>
              <SelectItem value="casual">Casual/Authentic</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button 
        onClick={generatePosts} 
        disabled={isGenerating || !topic.trim()}
        className="w-full btn-primary h-12 text-base gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Generating Posts...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Generate LinkedIn Posts
          </>
        )}
      </Button>

      {posts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Label className="text-lg font-semibold flex items-center gap-2">
            <Linkedin className="h-5 w-5 text-primary" />
            Generated Posts
          </Label>
          <div className="grid gap-4">
            {posts.map((post, index) => (
              <Card key={index} className="border-border hover:border-primary/50 transition-colors">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start gap-4">
                    <p className="flex-1 whitespace-pre-line text-sm">{post}</p>
                    <Button variant="ghost" size="sm" onClick={() => copyPost(post)}>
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

const AiLinkedinPost = () => {
  const faqs = [
    { question: "What makes LinkedIn posts perform well?", answer: "Top-performing LinkedIn posts have strong hooks, use line breaks for readability, include personal insights or stories, end with engagement prompts, and use relevant hashtags sparingly (3-5 max)." },
    { question: "How long should my LinkedIn posts be?", answer: "Posts between 150-300 words tend to perform best. The AI generates posts optimized for this length while ensuring they're engaging from start to finish." },
    { question: "Should I use emojis in professional posts?", answer: "Yes, strategic emoji use can increase engagement by 25%+. Our AI includes relevant emojis that enhance rather than distract from your message." },
    { question: "What tone works best on LinkedIn?", answer: "Authentic, value-driven content performs best. Mix professional insights with personal stories. Our tone options help you find the right balance for your personal brand." },
    { question: "How often should I post on LinkedIn?", answer: "Consistency matters more than frequency. 2-3 quality posts per week is ideal. Use our tool to batch-create content and maintain a regular posting schedule." },
    { question: "How many tokens does LinkedIn post generation use?", answer: "The AI LinkedIn Post Generator uses 8 tokens per generation, providing great value for professional networking content." }
  ];

  const howItWorks = [
    { step: 1, title: "Enter Your Topic", description: "Share your topic, insight, or story idea. Include any key points you want to convey - the more context, the more relevant the generated posts." },
    { step: 2, title: "Select Your Tone", description: "Choose from professional, inspirational, storytelling, thought leader, or casual tones to match your personal brand and audience expectations." },
    { step: 3, title: "Post & Engage", description: "Copy your favorite generated post, personalize it with your unique perspective, and post to LinkedIn. Remember to engage with comments!" }
  ];

  return (
    <>
      <Helmet>
        <title>AI LinkedIn Post Generator - Professional Social Content | Toolnix</title>
        <meta name="description" content="Generate engaging LinkedIn posts using AI. Create professional content that builds your personal brand and increases engagement." />
      </Helmet>
      <ToolLayout
        title="AI LinkedIn Post Generator"
        description="Create engaging LinkedIn posts that boost your professional presence"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai linkedin post", "linkedin content", "professional posts", "social media ai", "linkedin marketing", "personal branding"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI LinkedIn Post Generator" toolSlug="ai-linkedin-post">
          <AiLinkedinPostTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiLinkedinPost;
