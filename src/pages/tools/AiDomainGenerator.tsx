import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Sparkles, Copy, AtSign, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const AiDomainGeneratorTool = () => {
  const [keywords, setKeywords] = useState("");
  const [industry, setIndustry] = useState("");
  const [domains, setDomains] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateDomains = async () => {
    if (!keywords.trim()) {
      toast.error("Please enter some keywords");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'domain_generation',
          keywords,
          industry
        }
      });

      if (error) throw error;

      if (data?.result) {
        setDomains(Array.isArray(data.result) ? data.result : [data.result]);
        toast.success("Domain names generated!");
      } else {
        const keywordParts = keywords.toLowerCase().split(/\s+/).slice(0, 2);
        const base = keywordParts.join('');
        setDomains([
          `${base}.com`,
          `get${base}.com`,
          `${base}hub.com`,
          `${base}ly.com`,
          `use${base}.com`,
          `${base}app.com`,
          `try${base}.com`,
          `${base}hq.com`,
          `my${base}.com`,
          `${base}io.io`,
          `${keywordParts[0]}${keywordParts[1] || 'ify'}.com`,
          `the${base}.com`,
          `${base}pro.com`,
          `hello${base}.com`,
          `${base}now.com`
        ]);
        toast.success("Domain names generated!");
      }
    } catch (error) {
      toast.error("Failed to generate domains. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyDomain = (domain: string) => {
    navigator.clipboard.writeText(domain);
    toast.success("Domain copied!");
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Label className="mb-2 block">Keywords *</Label>
          <Input
            placeholder="e.g., cloud sync, fast delivery, smart home"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
          />
        </div>

        <div>
          <Label className="mb-2 block">Industry (Optional)</Label>
          <Input
            placeholder="e.g., technology, healthcare, food"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
          />
        </div>
      </div>

      <Button 
        onClick={generateDomains} 
        disabled={isGenerating || !keywords.trim()}
        className="w-full btn-primary h-12 text-base gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Generating Domains...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Generate Domain Names
          </>
        )}
      </Button>

      {domains.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Label className="text-lg font-semibold flex items-center gap-2">
            <AtSign className="h-5 w-5 text-primary" />
            Generated Domain Names
          </Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {domains.map((domain, index) => (
              <Card key={index} className="border-border hover:border-primary/50 transition-colors cursor-pointer group" onClick={() => copyDomain(domain)}>
                <CardContent className="p-3 flex justify-between items-center">
                  <span className="font-mono text-sm">{domain}</span>
                  <Copy className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground" />
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            💡 Click any domain to copy. Check availability on your preferred registrar before registering!
          </p>
        </motion.div>
      )}
    </div>
  );
};

const AiDomainGenerator = () => {
  const faqs = [
    { question: "How do I choose the best domain name?", answer: "Look for domains that are short, memorable, easy to spell, and relevant to your business. Avoid hyphens and numbers when possible. The .com extension is still the most trusted." },
    { question: "Are the generated domains guaranteed to be available?", answer: "No, domain availability changes constantly. The AI generates creative name ideas, but you must check availability on a domain registrar like GoDaddy, Namecheap, or Google Domains." },
    { question: "What makes a good domain name?", answer: "Great domain names are short (under 15 characters), easy to pronounce and spell, memorable, relevant to your brand, and ideally end in .com or a relevant TLD." },
    { question: "Should I get multiple domain extensions?", answer: "If your budget allows, securing .com, .net, and your country-specific TLD (like .co.uk) can protect your brand from competitors and typosquatters." },
    { question: "What if my preferred domain is taken?", answer: "Consider adding prefixes (get, try, use, hello), suffixes (app, hub, hq), or using alternative TLDs like .io, .co, or .app for tech businesses." },
    { question: "How many tokens does domain generation use?", answer: "The AI Domain Generator uses 6 tokens per generation, making it very efficient for brainstorming domain ideas." }
  ];

  const howItWorks = [
    { step: 1, title: "Enter Keywords", description: "Type keywords related to your business, product, or brand. You can include 1-3 keywords that describe what you do or offer." },
    { step: 2, title: "Add Industry Context", description: "Optionally specify your industry to get more relevant domain suggestions tailored to your market." },
    { step: 3, title: "Check & Register", description: "Click to copy any domain you like, then verify availability on your preferred domain registrar and register before someone else does!" }
  ];

  return (
    <>
      <Helmet>
        <title>AI Domain Name Generator - Find Perfect Domain Names | Toolnix</title>
        <meta name="description" content="Generate creative, brandable domain names using AI. Find the perfect domain for your startup, business, or project in seconds." />
      </Helmet>
      <ToolLayout
        title="AI Domain Name Generator"
        description="Generate creative, brandable domain name ideas instantly"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai domain generator", "domain name ideas", "website name", "business domain", "domain finder", "domain suggestions"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI Domain Name Generator" toolSlug="ai-domain-generator">
          <AiDomainGeneratorTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiDomainGenerator;
