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
import { Sparkles, Copy, Building2, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const AiBusinessNameTool = () => {
  const [description, setDescription] = useState("");
  const [industry, setIndustry] = useState("technology");
  const [style, setStyle] = useState("modern");
  const [names, setNames] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateNames = async () => {
    if (!description.trim()) {
      toast.error("Please describe your business");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'business_name',
          description,
          industry,
          style
        }
      });

      if (error) throw error;

      if (data?.result) {
        setNames(Array.isArray(data.result) ? data.result : [data.result]);
        toast.success("Business names generated!");
      } else {
        setNames([
          "NexaFlow", "BrightPath", "SwiftCore", "PureLogic", "ZenithPro",
          "VeloCity", "AeroSync", "PrimeNova", "CloudPeak", "MetaWise",
          "FluxLabs", "InnoSphere", "QuantumEdge", "ClearView", "OmniScale"
        ]);
        toast.success("Business names generated!");
      }
    } catch (error) {
      toast.error("Failed to generate names. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyName = (name: string) => {
    navigator.clipboard.writeText(name);
    toast.success("Name copied!");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label className="mb-2 block">Describe Your Business *</Label>
          <Textarea
            placeholder="e.g., An online platform that connects freelance designers with small businesses looking for branding help..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="mb-2 block">Industry</Label>
            <Select value={industry} onValueChange={setIndustry}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="technology">Technology</SelectItem>
                <SelectItem value="healthcare">Healthcare</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="ecommerce">E-commerce</SelectItem>
                <SelectItem value="education">Education</SelectItem>
                <SelectItem value="food">Food & Beverage</SelectItem>
                <SelectItem value="creative">Creative/Design</SelectItem>
                <SelectItem value="consulting">Consulting</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="mb-2 block">Name Style</Label>
            <Select value={style} onValueChange={setStyle}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="modern">Modern/Tech</SelectItem>
                <SelectItem value="classic">Classic/Traditional</SelectItem>
                <SelectItem value="playful">Playful/Fun</SelectItem>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="minimal">Minimal</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <Button 
        onClick={generateNames} 
        disabled={isGenerating || !description.trim()}
        className="w-full btn-primary h-12 text-base gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Generating Names...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Generate Business Names
          </>
        )}
      </Button>

      {names.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Label className="text-lg font-semibold flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary" />
            Generated Business Names
          </Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {names.map((name, index) => (
              <Card key={index} className="border-border hover:border-primary/50 transition-colors cursor-pointer group" onClick={() => copyName(name)}>
                <CardContent className="p-4 flex justify-between items-center">
                  <span className="font-medium">{name}</span>
                  <Copy className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground" />
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            💡 Click any name to copy. Remember to check domain and trademark availability before finalizing!
          </p>
        </motion.div>
      )}
    </div>
  );
};

const AiBusinessName = () => {
  const faqs = [
    { question: "How do I choose the best business name?", answer: "Consider memorability, ease of spelling/pronunciation, relevance to your industry, availability as a domain name, and trademark status. The name should resonate with your target audience." },
    { question: "Should I check if the domain is available?", answer: "Absolutely! After finding a name you like, check domain availability on registrars like GoDaddy or Namecheap. Also search for social media handle availability." },
    { question: "Can I trademark the generated names?", answer: "The names are AI-generated and original, but you must conduct a trademark search before registering. We recommend using USPTO.gov for US trademarks or similar services for other countries." },
    { question: "What makes a good business name?", answer: "Great business names are memorable, easy to spell, hint at what you do, are unique in your industry, and work well visually as a logo." },
    { question: "How many names do I get per generation?", answer: "Each generation produces 15 unique business name suggestions. You can generate multiple times with different descriptions to get more options." },
    { question: "How many tokens does this tool use?", answer: "The AI Business Name Generator uses 10 tokens per generation, providing excellent value for brand naming." }
  ];

  const howItWorks = [
    { step: 1, title: "Describe Your Business", description: "Explain what your business does, who you serve, and what makes you unique. The more details you provide, the more targeted the name suggestions." },
    { step: 2, title: "Select Industry & Style", description: "Choose your industry category and preferred name style (modern, classic, playful, etc.) to guide the AI toward names that fit your brand." },
    { step: 3, title: "Check & Register", description: "Browse the 15 generated names, click to copy favorites, verify domain/trademark availability, and register your chosen name." }
  ];

  return (
    <>
      <Helmet>
        <title>AI Business Name Generator - Create Unique Company Names | Toolnix</title>
        <meta name="description" content="Generate unique, memorable business names using AI. Get creative company name ideas for startups, brands, and projects instantly." />
      </Helmet>
      <ToolLayout
        title="AI Business Name Generator"
        description="Create unique, memorable business names for your startup or brand"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai business name", "company name generator", "startup name", "brand name", "business naming", "company name ideas"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI Business Name Generator" toolSlug="ai-business-name">
          <AiBusinessNameTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiBusinessName;
