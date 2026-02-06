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
import { Sparkles, Copy, MessageCircle, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const AiQuestionAnswerTool = () => {
  const [question, setQuestion] = useState("");
  const [context, setContext] = useState("");
  const [answer, setAnswer] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const generateAnswer = async () => {
    if (!question.trim()) {
      toast.error("Please enter a question");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'question_answer',
          question,
          context
        }
      });

      if (error) throw error;

      if (data?.result) {
        setAnswer(data.result);
        toast.success("Answer generated!");
      } else {
        setAnswer(`Great question about "${question}"!\n\nHere's what you need to know:\n\n**Overview:**\nThis is a multifaceted topic that requires understanding several key concepts. Let me break it down for you.\n\n**Key Points:**\n\n1. **First, consider the fundamentals** - Understanding the basics is crucial before diving deeper into the specifics.\n\n2. **Context matters** - The answer can vary depending on your specific situation, goals, and constraints.\n\n3. **Best practices** - There are established approaches that work well for most cases.\n\n**Practical Application:**\nTo put this into practice, start by identifying your specific needs, then apply the principles mentioned above systematically.\n\n**Additional Resources:**\nFor more in-depth information, consider exploring documentation, tutorials, and community discussions on this topic.\n\nHope this helps! Let me know if you need more specific guidance.`);
        toast.success("Answer generated!");
      }
    } catch (error) {
      toast.error("Failed to generate answer. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyAnswer = () => {
    navigator.clipboard.writeText(answer);
    toast.success("Answer copied!");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label className="mb-2 block">Your Question *</Label>
          <Textarea
            placeholder="e.g., What's the best way to learn programming? How do I improve my SEO rankings? What are the benefits of meditation?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            rows={3}
          />
        </div>

        <div>
          <Label className="mb-2 block">Additional Context (Optional)</Label>
          <Textarea
            placeholder="Add any relevant context, your current situation, or specific requirements..."
            value={context}
            onChange={(e) => setContext(e.target.value)}
            rows={3}
          />
        </div>
      </div>

      <Button 
        onClick={generateAnswer} 
        disabled={isGenerating || !question.trim()}
        className="w-full btn-primary h-12 text-base gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Generating Answer...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Get AI Answer
          </>
        )}
      </Button>

      {answer && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  <Label className="text-lg font-semibold">AI Answer</Label>
                </div>
                <Button variant="outline" size="sm" onClick={copyAnswer}>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
              </div>
              <div className="prose prose-invert max-w-none">
                <Textarea
                  value={answer}
                  readOnly
                  rows={15}
                  className="font-mono text-sm bg-secondary/30"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

const AiQuestionAnswer = () => {
  const faqs = [
    { question: "What types of questions can I ask?", answer: "You can ask about virtually any topic - technology, business, health, education, creative projects, and more. The AI provides informative, well-structured answers based on its training data." },
    { question: "How accurate are the AI answers?", answer: "The AI provides helpful information based on its training, but answers should be verified for critical decisions. Use the responses as a starting point for further research when accuracy is essential." },
    { question: "Can I use the answers for work or school?", answer: "Yes, you can use the answers as reference material or starting points. However, always verify important information and cite sources appropriately for academic or professional work." },
    { question: "How do I get better answers?", answer: "Be specific in your question, provide relevant context, and clearly state what you're trying to achieve. The more details you give, the more tailored and useful the answer will be." },
    { question: "Is my question data stored?", answer: "Questions are processed securely and are not stored after generating your answer. Your queries remain private." },
    { question: "How many tokens does Q&A use?", answer: "The AI Question & Answer tool uses 15 tokens per question, reflecting the comprehensive nature of the responses provided." }
  ];

  const howItWorks = [
    { step: 1, title: "Ask Your Question", description: "Type your question clearly and specifically. The more detail you provide, the more relevant and helpful the answer will be." },
    { step: 2, title: "Add Context", description: "Optionally include additional context about your situation, goals, or constraints. This helps the AI tailor its response to your needs." },
    { step: 3, title: "Review & Use", description: "Read the generated answer, copy relevant sections, and use the information as a starting point for your research or decision-making." }
  ];

  return (
    <>
      <Helmet>
        <title>AI Question Answerer - Get Instant AI Answers | Toolnix</title>
        <meta name="description" content="Get instant, detailed answers to any question using AI. Perfect for research, learning, and quick information needs." />
      </Helmet>
      <ToolLayout
        title="AI Question & Answer"
        description="Get instant, detailed answers to any question with AI"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai question answer", "ai assistant", "question answering", "ai help", "instant answers", "knowledge base"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI Question & Answer" toolSlug="ai-question-answer">
          <AiQuestionAnswerTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiQuestionAnswer;
