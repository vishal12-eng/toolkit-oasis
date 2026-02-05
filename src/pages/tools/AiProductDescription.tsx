import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Loader2, Copy, ShoppingBag } from "lucide-react";

const tones = [
  { id: "professional", name: "Professional" },
  { id: "playful", name: "Playful & Fun" },
  { id: "luxury", name: "Luxury & Premium" },
  { id: "casual", name: "Casual & Friendly" },
  { id: "technical", name: "Technical & Detailed" },
];

const AiProductDescription = () => {
  const [productName, setProductName] = useState("");
  const [features, setFeatures] = useState("");
  const [tone, setTone] = useState("professional");
  const [description, setDescription] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleGenerate = async () => {
    if (!productName.trim() || !features.trim()) {
      toast.error("Please provide product name and features");
      return;
    }

    setIsProcessing(true);
    try {
      const toneName = tones.find(t => t.id === tone)?.name;

      const { data, error } = await supabase.functions.invoke("ai-process", {
        body: {
          type: "product-description",
          prompt: `Write a compelling product description with a ${toneName} tone.

Product Name: ${productName}
Key Features: ${features}

Create:
1. An attention-grabbing headline
2. An engaging product description (2-3 paragraphs)
3. A bullet point list of key benefits
4. A call-to-action

Make it persuasive and focused on customer benefits.`,
        },
      });

      if (error) throw error;
      setDescription(data.result);
      toast.success("Description generated successfully!");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to generate description. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(description);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>AI Product Description Generator | Toolnix</title>
        <meta name="description" content="Generate compelling product descriptions using AI" />
      </Helmet>
      <ToolLayout
        title="AI Product Description"
        description="Generate compelling, sales-driving product descriptions using AI"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai", "product", "description", "ecommerce", "copywriting"]}
        faqs={[
          { question: "What makes a good product description?", answer: "Focus on benefits, use sensory words, and include social proof." },
          { question: "Can I use this for any product?", answer: "Yes, it works for physical products, digital goods, and services." },
        ]}
        howItWorks={[
          { step: 1, title: "Enter Details", description: "Add product name and features" },
          { step: 2, title: "Choose Tone", description: "Select your brand voice" },
          { step: 3, title: "Generate", description: "Get a compelling description" },
        ]}
      >
        <PremiumGate toolName="AI Product Description" toolSlug="ai-product-description">
          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Product Name</label>
                <Input
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="e.g., Wireless Bluetooth Headphones"
                  className="bg-background/50 border-border/50 focus:border-primary/50"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Tone</label>
                <Select value={tone} onValueChange={setTone}>
                  <SelectTrigger className="bg-background/50 border-border/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {tones.map((t) => (
                      <SelectItem key={t.id} value={t.id}>
                        {t.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Key Features</label>
                <Textarea
                  value={features}
                  onChange={(e) => setFeatures(e.target.value)}
                  placeholder="List the main features, materials, benefits, specs..."
                  className="min-h-[150px] bg-background/50 border-border/50 focus:border-primary/50"
                />
              </div>

              <Button
                onClick={handleGenerate}
                disabled={isProcessing || !productName.trim() || !features.trim()}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Generate Description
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
                <label className="text-sm font-medium text-foreground/80">Generated Description</label>
                {description && (
                  <Button variant="outline" size="sm" onClick={handleCopy}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                )}
              </div>
              <div className="min-h-[350px] max-h-[500px] p-4 rounded-lg bg-background/50 border border-border/50 overflow-auto">
                {description ? (
                  <p className="text-foreground/90 whitespace-pre-wrap">{description}</p>
                ) : (
                  <p className="text-muted-foreground italic">Your product description will appear here...</p>
                )}
              </div>
            </motion.div>
          </div>
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiProductDescription;
