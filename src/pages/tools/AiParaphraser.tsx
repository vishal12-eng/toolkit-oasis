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
import { Loader2, Copy, RefreshCw } from "lucide-react";

const tones = [
  { id: "standard", name: "Standard", description: "Clear and neutral rewording" },
  { id: "formal", name: "Formal", description: "Professional and academic tone" },
  { id: "casual", name: "Casual", description: "Friendly and conversational" },
  { id: "creative", name: "Creative", description: "Unique and expressive" },
  { id: "simple", name: "Simple", description: "Easy to understand" },
];

const AiParaphraser = () => {
  const [text, setText] = useState("");
  const [paraphrasedText, setParaphrasedText] = useState("");
  const [tone, setTone] = useState("standard");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleParaphrase = async () => {
    if (!text.trim()) {
      toast.error("Please enter some text to paraphrase");
      return;
    }

    setIsProcessing(true);
    try {
      const { data, error } = await supabase.functions.invoke("ai-process", {
        body: {
          type: "paraphrase",
          prompt: `Paraphrase the following text in a ${tone} tone. Keep the meaning but use different words and sentence structures.

Text to paraphrase:
${text}`,
        },
      });

      if (error) throw error;
      setParaphrasedText(data.result);
      toast.success("Text paraphrased successfully!");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to paraphrase text. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(paraphrasedText);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>AI Paraphraser | Toolnix</title>
        <meta name="description" content="Rephrase and reword text using AI with different tones" />
      </Helmet>
      <ToolLayout
        title="AI Paraphraser"
        description="Rephrase and reword your text using AI with different tone options"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai", "paraphrase", "reword", "rephrase", "rewrite"]}
        faqs={[
          { question: "How does paraphrasing work?", answer: "AI rewrites your text using different words while keeping the original meaning." },
          { question: "Can I choose different tones?", answer: "Yes, you can select from standard, formal, casual, creative, and simple tones." },
        ]}
        howItWorks={[
          { step: 1, title: "Enter Text", description: "Paste the text you want to paraphrase" },
          { step: 2, title: "Select Tone", description: "Choose your preferred writing style" },
          { step: 3, title: "Get Results", description: "Copy the reworded text" },
        ]}
      >
        <PremiumGate toolName="AI Paraphraser" toolSlug="ai-paraphraser">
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
                placeholder="Enter text to paraphrase..."
                className="min-h-[250px] bg-background/50 border-border/50 focus:border-primary/50"
              />
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Tone</label>
                <Select value={tone} onValueChange={setTone}>
                  <SelectTrigger className="bg-background/50 border-border/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {tones.map((t) => (
                      <SelectItem key={t.id} value={t.id}>
                        <div>
                          <span className="font-medium">{t.name}</span>
                          <span className="text-muted-foreground ml-2">- {t.description}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleParaphrase}
                disabled={isProcessing || !text.trim()}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Paraphrasing...
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Paraphrase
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
                <label className="text-sm font-medium text-foreground/80">Paraphrased Text</label>
                {paraphrasedText && (
                  <Button variant="outline" size="sm" onClick={handleCopy}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                )}
              </div>
              <div className="min-h-[300px] p-4 rounded-lg bg-background/50 border border-border/50">
                {paraphrasedText ? (
                  <p className="text-foreground/90 whitespace-pre-wrap">{paraphrasedText}</p>
                ) : (
                  <p className="text-muted-foreground italic">Paraphrased text will appear here...</p>
                )}
              </div>
            </motion.div>
          </div>
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiParaphraser;
