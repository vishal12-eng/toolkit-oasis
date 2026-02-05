import { useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Palette, Sparkles, Download, Loader2 } from "lucide-react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import PremiumGate from "@/components/PremiumGate";
import { supabase } from "@/integrations/supabase/client";

const AiLogoMaker = () => {
  const [brandName, setBrandName] = useState("");
  const [description, setDescription] = useState("");
  const [style, setStyle] = useState("modern");
  const [colorScheme, setColorScheme] = useState("vibrant");
  const [generatedLogo, setGeneratedLogo] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const styles = [
    { value: "modern", label: "Modern & Minimal" },
    { value: "vintage", label: "Vintage & Classic" },
    { value: "playful", label: "Playful & Fun" },
    { value: "corporate", label: "Corporate & Professional" },
    { value: "tech", label: "Tech & Futuristic" },
    { value: "organic", label: "Organic & Natural" },
  ];

  const colorSchemes = [
    { value: "vibrant", label: "Vibrant Colors" },
    { value: "pastel", label: "Soft Pastels" },
    { value: "monochrome", label: "Monochrome" },
    { value: "gradient", label: "Gradient" },
    { value: "earth", label: "Earth Tones" },
    { value: "neon", label: "Neon & Bold" },
  ];

  const handleGenerate = async () => {
    if (!brandName.trim()) {
      toast.error("Please enter a brand name");
      return;
    }

    setIsGenerating(true);
    try {
      const prompt = `Create a professional logo design for a brand called "${brandName}". ${description ? `Brand description: ${description}. ` : ""}Style: ${styles.find(s => s.value === style)?.label}. Color scheme: ${colorSchemes.find(c => c.value === colorScheme)?.label}. The logo should be clean, scalable, and memorable. Create it on a transparent or simple background.`;

      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'logo-generate',
          prompt
        }
      });

      if (error) throw error;
      
      if (data?.image) {
        setGeneratedLogo(data.image);
        toast.success("Logo generated successfully!");
      } else {
        throw new Error("No image generated");
      }
    } catch (error) {
      console.error("Generation error:", error);
      toast.error("Failed to generate logo. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!generatedLogo) return;
    
    const link = document.createElement("a");
    link.href = generatedLogo;
    link.download = `${brandName.toLowerCase().replace(/\s+/g, '-')}-logo.png`;
    link.click();
    toast.success("Logo downloaded!");
  };

  return (
    <PremiumGate toolName="AI Logo Maker" toolSlug="ai-logo-maker">
      <ToolLayout
        title="AI Logo Maker"
        description="Generate professional logos for your brand using AI"
        category="AI Tools"
        categoryPath="/category/ai"
      >
        <Helmet>
          <title>AI Logo Maker - Generate Professional Logos | Toolnix</title>
          <meta name="description" content="Create stunning professional logos for your brand using AI. Choose from various styles and color schemes." />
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
                  <Palette className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">Logo Settings</h2>
              </div>

              <div className="space-y-5">
                <div>
                  <Label htmlFor="brandName">Brand Name *</Label>
                  <Input
                    id="brandName"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="e.g., TechFlow, GreenLeaf, Nexus"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Brand Description (Optional)</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your brand, industry, or what makes it unique..."
                    rows={3}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label>Logo Style</Label>
                  <Select value={style} onValueChange={setStyle}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {styles.map((s) => (
                        <SelectItem key={s.value} value={s.value}>
                          {s.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Color Scheme</Label>
                  <Select value={colorScheme} onValueChange={setColorScheme}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {colorSchemes.map((c) => (
                        <SelectItem key={c.value} value={c.value}>
                          {c.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={handleGenerate}
                  disabled={isGenerating || !brandName.trim()}
                  className="w-full btn-primary"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Generating Logo...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Logo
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
            <div className="p-6 rounded-xl bg-card border border-border min-h-[400px] flex flex-col">
              <h2 className="text-xl font-semibold mb-4">Generated Logo</h2>
              
              {generatedLogo ? (
                <div className="flex-1 flex flex-col">
                  <div className="flex-1 flex items-center justify-center bg-[#1a1a2e] rounded-lg p-8 mb-4">
                    <img
                      src={generatedLogo}
                      alt="Generated logo"
                      className="max-w-full max-h-64 object-contain"
                    />
                  </div>
                  <Button onClick={handleDownload} className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Download Logo
                  </Button>
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Palette className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Your generated logo will appear here</p>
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

export default AiLogoMaker;
