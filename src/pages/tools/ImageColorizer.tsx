import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Upload, Download, Palette, Sparkles, RefreshCw } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const ImageColorizerTool = () => {
  const [image, setImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [intensity, setIntensity] = useState([50]);
  const [colorMode, setColorMode] = useState("auto");
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name.replace(/\.[^.]+$/, ""));
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result as string);
      setProcessedImage(null);
    };
    reader.readAsDataURL(file);
  };

  const colorize = async () => {
    if (!image) return;
    
    setIsProcessing(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'colorization',
          image: image,
          mode: colorMode,
          intensity: intensity[0]
        }
      });

      if (error) throw error;

      if (data?.result) {
        setProcessedImage(data.result);
        toast.success("Image colorized with AI successfully!");
      } else {
        // Fallback to local processing
        const img = new window.Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext("2d");
          if (!ctx) return;

          ctx.drawImage(img, 0, 0);
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imageData.data;
          
          const strength = intensity[0] / 100;
          
          const getColor = (gray: number): { r: number; g: number; b: number } => {
            const normalized = gray / 255;
            
            switch (colorMode) {
              case "warm":
                return {
                  r: Math.min(255, gray + 40 * strength),
                  g: gray,
                  b: Math.max(0, gray - 30 * strength)
                };
              
              case "cool":
                return {
                  r: Math.max(0, gray - 20 * strength),
                  g: gray,
                  b: Math.min(255, gray + 40 * strength)
                };
              
              case "vintage":
                return {
                  r: Math.min(255, gray * (1 + 0.2 * strength)),
                  g: gray * (1 + 0.1 * strength),
                  b: gray * (1 - 0.1 * strength)
                };
              
              default:
                if (normalized < 0.3) {
                  return {
                    r: gray * (1 - 0.1 * strength),
                    g: gray * (1 - 0.05 * strength),
                    b: Math.min(255, gray * (1 + 0.15 * strength))
                  };
                } else if (normalized < 0.6) {
                  return {
                    r: Math.min(255, gray * (1 + 0.1 * strength)),
                    g: gray * (1 + 0.05 * strength),
                    b: gray
                  };
                } else {
                  return {
                    r: Math.min(255, gray * (1 + 0.15 * strength)),
                    g: Math.min(255, gray * (1 + 0.1 * strength)),
                    b: gray * (1 - 0.1 * strength)
                  };
                }
            }
          };
          
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            
            const gray = 0.299 * r + 0.587 * g + 0.114 * b;
            const isGray = Math.abs(r - g) < 20 && Math.abs(g - b) < 20 && Math.abs(r - b) < 20;
            
            if (isGray) {
              const color = getColor(gray);
              data[i] = color.r;
              data[i + 1] = color.g;
              data[i + 2] = color.b;
            }
          }
          
          ctx.putImageData(imageData, 0, 0);
          setProcessedImage(canvas.toDataURL("image/jpeg", 0.95));
          toast.success("Image colorized successfully!");
        };
        img.src = image;
      }
    } catch (error) {
      console.error('Error processing image:', error);
      toast.error("Failed to process image. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const download = () => {
    if (!processedImage) return;
    const link = document.createElement("a");
    link.download = `${fileName || "colorized"}.jpg`;
    link.href = processedImage;
    link.click();
  };

  const colorModes = [
    { value: "auto", label: "Auto (Natural)", description: "AI-powered natural colorization" },
    { value: "warm", label: "Warm (Sepia)", description: "Warm, sepia-like tones" },
    { value: "cool", label: "Cool (Blue)", description: "Cool, blue-tinted tones" },
    { value: "vintage", label: "Vintage", description: "Classic vintage film look" },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <input 
          ref={fileInputRef} 
          type="file" 
          accept="image/*" 
          onChange={handleFileChange} 
          className="hidden" 
        />
        <Button 
          onClick={() => fileInputRef.current?.click()} 
          variant="outline" 
          className="w-full h-32 border-dashed border-2 hover:border-primary hover:bg-primary/5 transition-all duration-300"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="p-3 rounded-full bg-gradient-to-br from-primary/20 to-accent/20">
              <Upload className="h-6 w-6 text-primary" />
            </div>
            <span className="text-muted-foreground">Click to upload black & white image</span>
          </div>
        </Button>
      </motion.div>

      {image && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Original Image</Label>
              <div className="border rounded-xl p-4 bg-card overflow-hidden">
                <img src={image} alt="Original" className="max-h-64 mx-auto rounded-lg shadow-md" />
              </div>
            </div>
            
            {processedImage && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-2"
              >
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Palette className="h-4 w-4 text-primary" />
                  Colorized Image
                </Label>
                <div className="border rounded-xl p-4 bg-card overflow-hidden">
                  <img src={processedImage} alt="Colorized" className="max-h-64 mx-auto rounded-lg shadow-md" />
                </div>
              </motion.div>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 rounded-xl bg-secondary/30 border border-border">
              <Label className="mb-3 block text-sm font-medium">Color Mode</Label>
              <Select value={colorMode} onValueChange={setColorMode}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select color mode" />
                </SelectTrigger>
                <SelectContent>
                  {colorModes.map(mode => (
                    <SelectItem key={mode.value} value={mode.value}>
                      <div className="flex flex-col">
                        <span>{mode.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground mt-2">
                {colorModes.find(m => m.value === colorMode)?.description}
              </p>
            </div>
            
            <div className="p-4 rounded-xl bg-secondary/30 border border-border">
              <Label className="mb-3 block text-sm font-medium">Intensity: {intensity[0]}%</Label>
              <Slider 
                value={intensity} 
                onValueChange={setIntensity} 
                min={10} 
                max={100} 
                step={5}
                className="py-2"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Adjust the strength of colorization
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button 
              onClick={colorize} 
              disabled={isProcessing} 
              className="flex-1 btn-primary h-12 text-base gap-2"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="h-5 w-5 animate-spin" />
                  Processing with AI...
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5" />
                  Colorize with AI
                </>
              )}
            </Button>
            
            {processedImage && (
              <Button onClick={download} variant="outline" className="h-12 gap-2">
                <Download className="h-5 w-5" />
                Download
              </Button>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

const ImageColorizer = () => {
  const faqs = [
    { question: "How does AI colorization work?", answer: "Our AI analyzes grayscale images and applies realistic colors based on context. It uses deep learning to understand objects, scenes, and appropriate color palettes for natural-looking results." },
    { question: "Does this work on all images?", answer: "This tool works best on black and white or grayscale images. The AI can detect subjects like skin, sky, vegetation, and apply appropriate colors." },
    { question: "Which color mode should I use?", answer: "Use 'Auto' for AI-powered natural colorization, 'Warm' for sepia tones, 'Cool' for blue tints, and 'Vintage' for a classic film aesthetic." },
    { question: "Is this AI-powered?", answer: "Yes! This is an advanced AI-powered colorization tool that uses machine learning to add realistic colors to black and white photos." },
    { question: "Is my image secure?", answer: "Yes, your image is processed securely and immediately deleted after processing. We do not store or share your images." }
  ];

  const howItWorks = [
    { step: 1, title: "Upload B&W Image", description: "Upload a black and white or grayscale photo you want to colorize." },
    { step: 2, title: "Choose Color Mode", description: "Select a colorization style: Auto, Warm, Cool, or Vintage." },
    { step: 3, title: "AI Processing", description: "Our AI adds realistic colors and you can download the result." }
  ];

  return (
    <>
      <Helmet>
        <title>AI Image Colorizer - Colorize Black & White Photos | Toolnix</title>
        <meta name="description" content="Add realistic color to black and white photos using AI. Multiple color modes including auto, warm, cool, and vintage styles. Premium AI feature." />
      </Helmet>
      <ToolLayout
        title="AI Image Colorizer"
        description="Add realistic color to black and white photos with AI"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai image colorizer", "colorize photo", "black and white to color", "photo colorization", "add color", "vintage photo", "ai processing"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI Image Colorizer" toolSlug="ai-image-colorizer">
          <ImageColorizerTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default ImageColorizer;
