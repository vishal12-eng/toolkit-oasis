import { useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Code, Sparkles, Copy, Loader2, Check } from "lucide-react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import PremiumGate from "@/components/PremiumGate";
import { supabase } from "@/integrations/supabase/client";

const AiCodeExplainer = () => {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("auto");
  const [detailLevel, setDetailLevel] = useState("detailed");
  const [explanation, setExplanation] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const languages = [
    { value: "auto", label: "Auto-detect" },
    { value: "javascript", label: "JavaScript" },
    { value: "typescript", label: "TypeScript" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "cpp", label: "C++" },
    { value: "csharp", label: "C#" },
    { value: "go", label: "Go" },
    { value: "rust", label: "Rust" },
    { value: "sql", label: "SQL" },
    { value: "html", label: "HTML/CSS" },
  ];

  const detailLevels = [
    { value: "brief", label: "Brief Summary" },
    { value: "detailed", label: "Detailed Explanation" },
    { value: "beginner", label: "Beginner-Friendly" },
    { value: "expert", label: "Expert Deep-Dive" },
  ];

  const handleExplain = async () => {
    if (!code.trim()) {
      toast.error("Please paste some code to explain");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'code-explain',
          code,
          language: languages.find(l => l.value === language)?.label || "Auto-detect",
          detailLevel: detailLevels.find(d => d.value === detailLevel)?.label || "Detailed"
        }
      });

      if (error) throw error;
      
      if (data?.content) {
        setExplanation(data.content);
        toast.success("Code explained!");
      } else {
        throw new Error("No explanation generated");
      }
    } catch (error) {
      console.error("Explanation error:", error);
      toast.error("Failed to explain code. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(explanation);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PremiumGate toolName="AI Code Explainer" toolSlug="ai-code-explainer">
      <ToolLayout
        title="AI Code Explainer"
        description="Understand any code with AI-powered explanations"
        category="AI Tools"
        categoryPath="/category/ai"
      >
        <Helmet>
          <title>AI Code Explainer - Understand Any Code | Toolnix</title>
          <meta name="description" content="Get clear explanations for any code snippet. Perfect for learning and code reviews." />
        </Helmet>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="p-6 rounded-xl bg-card border border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20">
                  <Code className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">Paste Your Code</h2>
              </div>

              <div className="space-y-5">
                <div>
                  <Label htmlFor="code">Code Snippet *</Label>
                  <Textarea
                    id="code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Paste your code here..."
                    rows={12}
                    className="mt-2 font-mono text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Language</Label>
                    <Select value={language} onValueChange={setLanguage}>
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {languages.map((l) => (
                          <SelectItem key={l.value} value={l.value}>
                            {l.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Detail Level</Label>
                    <Select value={detailLevel} onValueChange={setDetailLevel}>
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {detailLevels.map((d) => (
                          <SelectItem key={d.value} value={d.value}>
                            {d.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button
                  onClick={handleExplain}
                  disabled={isGenerating || !code.trim()}
                  className="w-full btn-primary"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing Code...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Explain This Code
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Output Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="p-6 rounded-xl bg-card border border-border min-h-[500px] flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Explanation</h2>
                {explanation && (
                  <Button variant="outline" size="sm" onClick={handleCopy}>
                    {copied ? (
                      <Check className="w-4 h-4 mr-2" />
                    ) : (
                      <Copy className="w-4 h-4 mr-2" />
                    )}
                    {copied ? "Copied!" : "Copy"}
                  </Button>
                )}
              </div>
              
              {explanation ? (
                <div className="flex-1 overflow-auto">
                  <div className="prose prose-invert max-w-none">
                    <pre className="whitespace-pre-wrap text-sm leading-relaxed text-foreground bg-secondary/50 p-4 rounded-lg">
                      {explanation}
                    </pre>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Code className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Your code explanation will appear here</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </ToolLayout>
    </PremiumGate>
  );
};

export default AiCodeExplainer;
