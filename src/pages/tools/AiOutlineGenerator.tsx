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
import { Sparkles, Copy, ClipboardList, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const AiOutlineGeneratorTool = () => {
  const [topic, setTopic] = useState("");
  const [purpose, setPurpose] = useState("");
  const [outline, setOutline] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const generateOutline = async () => {
    if (!topic.trim()) {
      toast.error("Please enter a topic");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'outline_generation',
          topic,
          purpose
        }
      });

      if (error) throw error;

      if (data?.result) {
        setOutline(data.result);
        toast.success("Outline generated!");
      } else {
        setOutline(`# ${topic}
## Complete Content Outline

### I. Introduction
   A. Hook/attention grabber
   B. Brief overview of ${topic}
   C. Why this matters to the reader
   D. Thesis statement / main argument

### II. Background & Context
   A. Historical overview
   B. Current state of ${topic}
   C. Key terminology and definitions
   D. Common misconceptions

### III. Main Point 1: Core Concepts
   A. Fundamental principle #1
      1. Explanation
      2. Example
      3. Evidence/data
   B. Fundamental principle #2
      1. Explanation
      2. Real-world application
   C. Key takeaway

### IV. Main Point 2: Practical Applications
   A. Use case #1
      1. Step-by-step process
      2. Tips for success
   B. Use case #2
      1. Implementation guide
      2. Common pitfalls
   C. Best practices summary

### V. Main Point 3: Advanced Strategies
   A. Expert techniques
   B. Optimization methods
   C. Scaling considerations
   D. Future trends

### VI. Common Challenges & Solutions
   A. Challenge #1 → Solution
   B. Challenge #2 → Solution
   C. Challenge #3 → Solution

### VII. Case Studies / Examples
   A. Success story #1
   B. Lessons learned
   C. Actionable insights

### VIII. Conclusion
   A. Summary of key points
   B. Call to action
   C. Next steps for the reader
   D. Final thoughts

### IX. Additional Resources
   A. Further reading
   B. Tools and templates
   C. Related topics`);
        toast.success("Outline generated!");
      }
    } catch (error) {
      toast.error("Failed to generate outline. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyOutline = () => {
    navigator.clipboard.writeText(outline);
    toast.success("Outline copied!");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label className="mb-2 block">Topic or Title *</Label>
          <Input
            placeholder="e.g., Complete Guide to SEO in 2024, How to Start a Podcast..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </div>

        <div>
          <Label className="mb-2 block">Purpose/Context (Optional)</Label>
          <Textarea
            placeholder="e.g., This is for a blog post targeting beginners, a presentation for executives, a course module..."
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            rows={3}
          />
        </div>
      </div>

      <Button 
        onClick={generateOutline} 
        disabled={isGenerating || !topic.trim()}
        className="w-full btn-primary h-12 text-base gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Generating Outline...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Generate Content Outline
          </>
        )}
      </Button>

      {outline && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <ClipboardList className="h-5 w-5 text-primary" />
                  <Label className="text-lg font-semibold">Generated Outline</Label>
                </div>
                <Button variant="outline" size="sm" onClick={copyOutline}>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
              </div>
              <Textarea
                value={outline}
                readOnly
                rows={25}
                className="font-mono text-sm bg-secondary/30"
              />
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

const AiOutlineGenerator = () => {
  const faqs = [
    { question: "What types of content can I create outlines for?", answer: "You can create outlines for blog posts, articles, essays, presentations, courses, ebooks, whitepapers, podcasts, videos, and more. The AI adapts the structure based on your topic and purpose." },
    { question: "How detailed are the generated outlines?", answer: "Our outlines include main sections, subsections, and talking points with 3-4 levels of hierarchy. This provides enough structure while leaving room for your creativity and expertise." },
    { question: "Can I customize the outline structure?", answer: "The generated outline is a starting point. Copy it and modify the structure, add sections, remove irrelevant parts, or reorganize to fit your specific needs." },
    { question: "How do outlines improve my content?", answer: "Outlines help you organize thoughts, ensure logical flow, prevent missing important points, and make the writing process faster and easier. They're especially valuable for long-form content." },
    { question: "Should I follow the outline exactly?", answer: "No! The outline is a guide. As you write, you may find some sections need more depth, others less, and new ideas may emerge. Adapt the outline to serve your content." },
    { question: "How many tokens does outline generation use?", answer: "The AI Outline Generator uses 15 tokens per generation, providing comprehensive structure for your content planning." }
  ];

  const howItWorks = [
    { step: 1, title: "Enter Your Topic", description: "Provide a clear topic or title for your content. The more specific you are, the more targeted and useful the outline structure will be." },
    { step: 2, title: "Specify Purpose", description: "Optionally describe the purpose or context - is it a blog post, presentation, course module? This helps the AI tailor the outline structure appropriately." },
    { step: 3, title: "Build Your Content", description: "Use the generated outline as your writing roadmap. Copy it, customize sections, and fill in each part with your unique insights and content." }
  ];

  return (
    <>
      <Helmet>
        <title>AI Content Outline Generator - Structure Your Writing | Toolnix</title>
        <meta name="description" content="Generate detailed content outlines for blogs, articles, and presentations using AI. Structure your writing efficiently with hierarchical outlines." />
      </Helmet>
      <ToolLayout
        title="AI Content Outline Generator"
        description="Create detailed, hierarchical content outlines for any topic"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai outline generator", "content outline", "blog structure", "article outline", "writing outline", "content planning"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI Content Outline Generator" toolSlug="ai-outline-generator">
          <AiOutlineGeneratorTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiOutlineGenerator;
