import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles, Copy, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const presets = [
  { id: 'blog', name: 'Blog Post', prompt: 'Write a compelling blog post about' },
  { id: 'social', name: 'Social Post', prompt: 'Create an engaging social media post about' },
  { id: 'email', name: 'Email', prompt: 'Write a professional email about' },
  { id: 'product', name: 'Product Description', prompt: 'Write a persuasive product description for' },
  { id: 'story', name: 'Short Story', prompt: 'Write a creative short story about' },
  { id: 'poem', name: 'Poem', prompt: 'Write a beautiful poem about' },
];

const AiTextGenerator = () => {
  const [prompt, setPrompt] = useState("");
  const [generatedText, setGeneratedText] = useState("");
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateText = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt");
      return;
    }
    
    setIsGenerating(true);
    try {
      const preset = presets.find(p => p.id === selectedPreset);
      const fullPrompt = preset ? `${preset.prompt} ${prompt}` : prompt;

      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: {
          action: 'generate-text',
          prompt: fullPrompt
        }
      });

      if (error) throw error;

      if (data.text) {
        setGeneratedText(data.text);
        toast.success("Text generated successfully!");
      } else {
        toast.error("No text was generated. Please try again.");
      }
    } catch (error: any) {
      console.error('Text generation error:', error);
      if (error.message?.includes('429')) {
        toast.error("Rate limit exceeded. Please wait and try again.");
      } else if (error.message?.includes('402')) {
        toast.error("AI credits exhausted. Please try again later.");
      } else {
        toast.error("Failed to generate text. Please try again.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedText);
    toast.success("Copied to clipboard!");
  };

  const faqs = [
    {
      question: "What types of content can I generate?",
      answer: "You can generate blog posts, social media content, emails, product descriptions, stories, poems, and any other text content you can describe."
    },
    {
      question: "How long can the generated text be?",
      answer: "The AI can generate text from a few words to several paragraphs. Be specific in your prompt about the desired length."
    },
    {
      question: "Can I use the generated content commercially?",
      answer: "Yes, all generated content is yours to use for any purpose, including commercial use. However, we recommend reviewing and editing for your specific needs."
    }
  ];

  const howItWorks = [
    { step: 1, title: "Choose Type", description: "Select a content type or write a custom prompt" },
    { step: 2, title: "Enter Details", description: "Describe what you want the AI to write" },
    { step: 3, title: "Generate & Use", description: "Get your AI-generated content instantly" }
  ];

  return (
    <ToolLayout
      title="AI Text Generator"
      description="Generate high-quality content with AI. Create blog posts, social media content, emails, stories, and more in seconds."
      category="AI Tools"
      categoryPath="/category/ai"
      keywords={["AI text generator", "content generator", "AI writing", "copywriting AI"]}
      faqs={faqs}
      howItWorks={howItWorks}
    >
      <PremiumGate toolName="AI Text Generator" toolSlug="ai-text-generator">
        <div className="space-y-6">
          <div className="space-y-4">
            <h3 className="font-medium">Content Type (Optional)</h3>
            <div className="flex flex-wrap gap-2">
              {presets.map(preset => (
                <button
                  key={preset.id}
                  onClick={() => setSelectedPreset(selectedPreset === preset.id ? null : preset.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedPreset === preset.id 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-secondary hover:bg-secondary/80'
                  }`}
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="font-medium">
              {selectedPreset 
                ? `${presets.find(p => p.id === selectedPreset)?.prompt}...`
                : "What would you like me to write?"
              }
            </label>
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={selectedPreset 
                ? "Enter your topic or subject..."
                : "Enter your prompt here. Be as specific as possible for best results."
              }
              className="min-h-[120px]"
            />
          </div>

          <div className="flex gap-3">
            <Button onClick={generateText} disabled={isGenerating} className="btn-primary">
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate
                </>
              )}
            </Button>
            {generatedText && (
              <>
                <Button variant="outline" onClick={generateText} disabled={isGenerating}>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Regenerate
                </Button>
                <Button variant="outline" onClick={copyToClipboard}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
              </>
            )}
          </div>

          {generatedText && (
            <div className="space-y-2">
              <h3 className="font-medium">Generated Content</h3>
              <div className="p-4 rounded-xl bg-secondary/30 border border-border whitespace-pre-wrap">
                {generatedText}
              </div>
            </div>
          )}
        </div>
      </PremiumGate>
    </ToolLayout>
  );
};

export default AiTextGenerator;
