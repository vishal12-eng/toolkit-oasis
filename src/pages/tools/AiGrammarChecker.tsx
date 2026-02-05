import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Loader2, Check, Copy, Sparkles } from "lucide-react";

const AiGrammarChecker = () => {
  const [text, setText] = useState("");
  const [correctedText, setCorrectedText] = useState("");
  const [corrections, setCorrections] = useState<string[]>([]);
  const [isChecking, setIsChecking] = useState(false);

  const handleCheck = async () => {
    if (!text.trim()) {
      toast.error("Please enter some text to check");
      return;
    }

    setIsChecking(true);
    try {
      const { data, error } = await supabase.functions.invoke("ai-process", {
        body: {
          type: "grammar-check",
          prompt: `Check the following text for grammar, spelling, and punctuation errors. Provide the corrected text and list all corrections made. Format your response as JSON with "correctedText" and "corrections" (array of strings) fields.

Text to check:
${text}`,
        },
      });

      if (error) throw error;

      try {
        const result = JSON.parse(data.result);
        setCorrectedText(result.correctedText || text);
        setCorrections(result.corrections || []);
      } catch {
        setCorrectedText(data.result);
        setCorrections([]);
      }
      
      toast.success("Grammar check complete!");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to check grammar. Please try again.");
    } finally {
      setIsChecking(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(correctedText);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>AI Grammar Checker | Toolnix</title>
        <meta name="description" content="Check and correct grammar, spelling, and punctuation using AI" />
      </Helmet>
      <ToolLayout
        title="AI Grammar Checker"
        description="Check and correct grammar, spelling, and punctuation using advanced AI"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai", "grammar", "spelling", "punctuation", "check", "correct"]}
        faqs={[
          { question: "What does this tool check?", answer: "It checks grammar, spelling, punctuation, and sentence structure." },
          { question: "Is this free?", answer: "This is a premium AI-powered tool requiring a subscription." },
        ]}
        howItWorks={[
          { step: 1, title: "Paste Text", description: "Enter the text you want to check" },
          { step: 2, title: "AI Analysis", description: "Our AI analyzes your text for errors" },
          { step: 3, title: "Get Corrections", description: "Review and copy the corrected text" },
        ]}
      >
        <PremiumGate toolName="AI Grammar Checker" toolSlug="ai-grammar-checker">
          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <label className="text-sm font-medium text-foreground/80">Your Text</label>
              <Textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your text here to check for grammar errors..."
                className="min-h-[300px] bg-background/50 border-border/50 focus:border-primary/50"
              />
              <Button
                onClick={handleCheck}
                disabled={isChecking || !text.trim()}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                {isChecking ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Checking...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Check Grammar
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
                <label className="text-sm font-medium text-foreground/80">Corrected Text</label>
                {correctedText && (
                  <Button variant="outline" size="sm" onClick={handleCopy}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                )}
              </div>
              <div className="min-h-[300px] p-4 rounded-lg bg-background/50 border border-border/50">
                {correctedText ? (
                  <p className="text-foreground/90 whitespace-pre-wrap">{correctedText}</p>
                ) : (
                  <p className="text-muted-foreground italic">Corrected text will appear here...</p>
                )}
              </div>
              {corrections.length > 0 && (
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
                  <h4 className="font-medium text-green-400 mb-2">Corrections Made:</h4>
                  <ul className="space-y-1">
                    {corrections.map((correction, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                        <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        {correction}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </div>
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiGrammarChecker;
