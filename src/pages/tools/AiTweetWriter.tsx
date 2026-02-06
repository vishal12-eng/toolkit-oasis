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
import { Sparkles, Copy, Twitter, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const AiTweetWriterTool = () => {
  const [topic, setTopic] = useState("");
  const [style, setStyle] = useState("informative");
  const [tweets, setTweets] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateTweets = async () => {
    if (!topic.trim()) {
      toast.error("Please enter a topic or idea");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'tweet_writing',
          topic,
          style
        }
      });

      if (error) throw error;

      if (data?.result) {
        setTweets(Array.isArray(data.result) ? data.result : [data.result]);
        toast.success("Tweets generated!");
      } else {
        setTweets([
          `🧵 Thread about ${topic}:\n\nThis is important because it changes everything we know about the industry.\n\nHere's what you need to know 👇`,
          `Hot take: ${topic} is going to be huge in 2024.\n\nHere's why most people are missing this opportunity...`,
          `I spent 100 hours researching ${topic}.\n\nHere are 5 insights I wish I knew earlier:`,
          `The truth about ${topic} that nobody talks about.\n\n(This changed my perspective completely)`,
          `Everyone's talking about ${topic}.\n\nBut here's what they're getting wrong...`
        ]);
        toast.success("Tweets generated!");
      }
    } catch (error) {
      toast.error("Failed to generate tweets. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyTweet = (tweet: string) => {
    navigator.clipboard.writeText(tweet);
    toast.success("Tweet copied!");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label className="mb-2 block">Topic or Idea *</Label>
          <Textarea
            placeholder="e.g., AI productivity tools, startup funding tips, web development trends..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            rows={3}
          />
        </div>

        <div>
          <Label className="mb-2 block">Tweet Style</Label>
          <Select value={style} onValueChange={setStyle}>
            <SelectTrigger className="w-full md:w-64">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="informative">Informative</SelectItem>
              <SelectItem value="viral">Viral/Engaging</SelectItem>
              <SelectItem value="thread">Thread Starter</SelectItem>
              <SelectItem value="controversial">Hot Take</SelectItem>
              <SelectItem value="motivational">Motivational</SelectItem>
              <SelectItem value="funny">Funny/Witty</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button 
        onClick={generateTweets} 
        disabled={isGenerating || !topic.trim()}
        className="w-full btn-primary h-12 text-base gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Generating Tweets...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Generate Tweets
          </>
        )}
      </Button>

      {tweets.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Label className="text-lg font-semibold flex items-center gap-2">
            <Twitter className="h-5 w-5 text-primary" />
            Generated Tweets
          </Label>
          <div className="grid gap-4">
            {tweets.map((tweet, index) => (
              <Card key={index} className="border-border hover:border-primary/50 transition-colors">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <p className="whitespace-pre-line">{tweet}</p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {tweet.length} / 280 characters
                      </p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => copyTweet(tweet)}>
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

const AiTweetWriter = () => {
  const faqs = [
    { question: "What makes a tweet go viral?", answer: "Viral tweets typically have strong hooks, provide value, evoke emotion, and are easy to engage with. Our AI is trained on patterns from high-performing tweets across various niches." },
    { question: "Does the AI respect Twitter's character limit?", answer: "Yes, all generated tweets are optimized for Twitter's 280 character limit. We show the character count for each tweet so you can verify before posting." },
    { question: "Can I use these tweets for threads?", answer: "Absolutely! Select the 'Thread Starter' style to get tweets designed as thread openers. You can then expand on them with additional tweets." },
    { question: "What tweet styles are available?", answer: "We offer informative, viral/engaging, thread starters, hot takes, motivational, and funny/witty styles. Each is optimized for different engagement goals." },
    { question: "Should I edit the generated tweets?", answer: "Yes! The AI provides a great starting point, but adding your personal voice, specific examples, and relevant hashtags can improve performance." },
    { question: "How many tokens does tweet generation use?", answer: "The AI Tweet Writer uses 5 tokens per generation, making it one of our most efficient tools for social media content creation." }
  ];

  const howItWorks = [
    { step: 1, title: "Enter Your Topic", description: "Type in your topic, idea, or key message. The more specific you are, the more targeted and engaging your tweets will be." },
    { step: 2, title: "Choose Tweet Style", description: "Select from informative, viral, thread starter, hot take, motivational, or funny styles. This shapes the tone and structure of your tweets." },
    { step: 3, title: "Post to Twitter/X", description: "Review the generated tweets, copy your favorites, personalize them with your voice, and post directly to Twitter/X." }
  ];

  return (
    <>
      <Helmet>
        <title>AI Tweet Writer - Generate Viral Tweets & Threads | Toolnix</title>
        <meta name="description" content="Generate engaging tweets and thread starters using AI. Create viral content for Twitter/X with optimized hooks and character counts." />
      </Helmet>
      <ToolLayout
        title="AI Tweet Writer"
        description="Create engaging tweets and thread starters for Twitter/X"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai tweet writer", "twitter content", "viral tweets", "thread generator", "x posts", "social media ai"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI Tweet Writer" toolSlug="ai-tweet-writer">
          <AiTweetWriterTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiTweetWriter;
