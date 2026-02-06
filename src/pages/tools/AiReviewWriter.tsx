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
import { Sparkles, Copy, MessageSquare, Loader2, Star } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const AiReviewWriterTool = () => {
  const [productName, setProductName] = useState("");
  const [experience, setExperience] = useState("");
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const generateReview = async () => {
    if (!productName.trim()) {
      toast.error("Please enter a product or service name");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'review_writing',
          productName,
          experience,
          rating
        }
      });

      if (error) throw error;

      if (data?.result) {
        setReview(data.result);
        toast.success("Review generated!");
      } else {
        const reviewTemplates = {
          5: `I absolutely love ${productName}! ${experience ? `My experience with ${experience} was outstanding. ` : ''}From the moment I started using it, I could tell this was a premium quality product. The attention to detail is remarkable, and it has exceeded all my expectations. The value for money is excellent, and I've already recommended it to friends and family. If you're considering ${productName}, don't hesitate - it's worth every penny! ⭐⭐⭐⭐⭐`,
          4: `${productName} has been a great addition to my routine. ${experience ? `${experience} was generally positive. ` : ''}There are a few minor areas that could be improved, but overall I'm very satisfied with my purchase. The quality is solid, and it does exactly what it promises. Would definitely recommend to others looking for a reliable option.`,
          3: `${productName} is decent but has room for improvement. ${experience ? `My experience with ${experience} was mixed. ` : ''}It works as advertised, but there are some features I wish were better. For the price point, it's acceptable, but I expected a bit more. Might work well for others depending on their specific needs.`
        };
        setReview(reviewTemplates[rating as keyof typeof reviewTemplates] || reviewTemplates[4]);
        toast.success("Review generated!");
      }
    } catch (error) {
      toast.error("Failed to generate review. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyReview = () => {
    navigator.clipboard.writeText(review);
    toast.success("Review copied!");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label className="mb-2 block">Product/Service Name *</Label>
          <Input
            placeholder="e.g., iPhone 15 Pro, Netflix subscription, Local coffee shop..."
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />
        </div>

        <div>
          <Label className="mb-2 block">Your Experience (Optional)</Label>
          <Textarea
            placeholder="Describe your experience, what you liked or disliked..."
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            rows={3}
          />
        </div>

        <div>
          <Label className="mb-2 block">Rating: {rating} Stars</Label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className="p-2 rounded-lg transition-colors hover:bg-secondary"
              >
                <Star 
                  className={`h-6 w-6 ${star <= rating ? 'fill-primary text-primary' : 'text-muted-foreground'}`} 
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      <Button 
        onClick={generateReview} 
        disabled={isGenerating || !productName.trim()}
        className="w-full btn-primary h-12 text-base gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Generating Review...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Generate Review
          </>
        )}
      </Button>

      {review && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  <Label className="text-lg font-semibold">Generated Review</Label>
                </div>
                <Button variant="outline" size="sm" onClick={copyReview}>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
              </div>
              <p className="text-muted-foreground leading-relaxed">{review}</p>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

const AiReviewWriter = () => {
  const faqs = [
    { question: "How does the AI Review Writer work?", answer: "The AI analyzes your product name, experience description, and rating to generate an authentic-sounding review. It uses natural language processing to create genuine, helpful reviews that match your sentiment." },
    { question: "Can I use these reviews commercially?", answer: "Yes, you can use the generated reviews for personal reference, helping you articulate your thoughts, or as a starting point for your own review. Always ensure your final review reflects your genuine experience." },
    { question: "How do I write a helpful review?", answer: "Great reviews are specific, mention both pros and cons, explain your use case, compare to alternatives if relevant, and help other buyers make informed decisions." },
    { question: "Should I edit the generated review?", answer: "We strongly recommend personalizing the review with your specific details, experiences, and voice. The AI provides a template that you should customize with authentic information." },
    { question: "What ratings are supported?", answer: "You can select from 1 to 5 stars. The AI adjusts the tone and content based on your rating - positive for higher ratings, balanced for mid-ratings, and constructive for lower ratings." },
    { question: "How many tokens does review generation use?", answer: "The AI Review Writer uses 8 tokens per generation, making it efficient for creating thoughtful, detailed reviews." }
  ];

  const howItWorks = [
    { step: 1, title: "Enter Product Details", description: "Type the name of the product or service you want to review. Optionally add specific details about your experience for a more personalized review." },
    { step: 2, title: "Select Your Rating", description: "Click the stars to set your rating from 1 to 5. This helps the AI generate a review that matches your overall sentiment." },
    { step: 3, title: "Personalize & Post", description: "Review the generated text, add your personal touches and specific experiences, then copy and post to your preferred review platform." }
  ];

  return (
    <>
      <Helmet>
        <title>AI Review Writer - Generate Product Reviews | Toolnix</title>
        <meta name="description" content="Generate authentic product and service reviews using AI. Create helpful reviews for Amazon, Google, Yelp, and more with ease." />
      </Helmet>
      <ToolLayout
        title="AI Review Writer"
        description="Generate helpful product and service reviews in seconds"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai review writer", "product review", "review generator", "amazon reviews", "google reviews", "customer reviews"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI Review Writer" toolSlug="ai-review-writer">
          <AiReviewWriterTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiReviewWriter;
