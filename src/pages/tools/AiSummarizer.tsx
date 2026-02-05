import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Loader2, Copy, FileText } from "lucide-react";

const AiSummarizer = () => {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [length, setLength] = useState([50]); // percentage
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSummarize = async () => {
    if (!text.trim()) {
      toast.error("Please enter some text to summarize");
      return;
    }

    setIsProcessing(true);
    try {
      const lengthDesc = length[0] < 30 ? "very brief" : length[0] < 60 ? "moderate" : "detailed";
      
      const { data, error } = await supabase.functions.invoke("ai-process", {
        body: {
          type: "summarize",
          prompt: `Summarize the following text. Create a ${lengthDesc} summary (approximately ${length[0]}% of the original length). Focus on the main points and key information.

Text to summarize:
${text}`,
        },
      });

      if (error) throw error;
      setSummary(data.result);
      toast.success("Text summarized successfully!");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to summarize text. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(summary);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>AI Text Summarizer | Toolnix</title>
        <meta name="description" content="Summarize long text into concise summaries using AI" />
      </Helmet>
      <ToolLayout
        title="AI Text Summarizer"
        description="Condense long articles, documents, or text into concise summaries using AI"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai", "summarize", "summary", "condense", "tldr"]}
        faqs={[
          { question: "How long can the input text be?", answer: "You can input up to several thousand words of text." },
          { question: "Can I control the summary length?", answer: "Yes, use the slider to adjust between brief and detailed summaries." },
        ]}
        howItWorks={[
          { step: 1, title: "Paste Text", description: "Enter the long text you want to summarize" },
          { step: 2, title: "Adjust Length", description: "Set your preferred summary length" },
          { step: 3, title: "Get Summary", description: "Receive a concise summary of the key points" },
        ]}
      >
        <PremiumGate toolName="AI Text Summarizer" toolSlug="ai-summarizer">
          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <label className="text-sm font-medium text-foreground/80">Original Text</label>
              <Textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your long text here..."
                className="min-h-[250px] bg-background/50 border-border/50 focus:border-primary/50"
              />
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <label className="text-sm font-medium text-foreground/80">Summary Length</label>
                  <span className="text-sm text-muted-foreground">{length[0]}%</span>
                </div>
                <Slider
                  value={length}
                  onValueChange={setLength}
                  min={10}
                  max={80}
                  step={10}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Brief</span>
                  <span>Detailed</span>
                </div>
              </div>

              <Button
                onClick={handleSummarize}
                disabled={isProcessing || !text.trim()}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Summarizing...
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4 mr-2" />
                    Summarize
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
                <label className="text-sm font-medium text-foreground/80">Summary</label>
                {summary && (
                  <Button variant="outline" size="sm" onClick={handleCopy}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                )}
              </div>
              <div className="min-h-[300px] p-4 rounded-lg bg-background/50 border border-border/50">
                {summary ? (
                  <p className="text-foreground/90 whitespace-pre-wrap">{summary}</p>
                ) : (
                  <p className="text-muted-foreground italic">Summary will appear here...</p>
                )}
              </div>
              {summary && text && (
                <div className="flex gap-4 text-sm text-muted-foreground">
                  <span>Original: {text.split(/\s+/).length} words</span>
                  <span>Summary: {summary.split(/\s+/).length} words</span>
                </div>
              )}
            </motion.div>
          </div>
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiSummarizer;
