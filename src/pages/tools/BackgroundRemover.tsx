import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Upload, Download, Scissors, Sparkles, RefreshCw } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const BackgroundRemoverTool = () => {
  const [image, setImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [threshold, setThreshold] = useState([30]);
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

  const removeBackground = async () => {
    if (!image) return;
    
    setIsProcessing(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'background_removal',
          image: image,
        }
      });

      if (error) throw error;

      if (data?.result) {
        setProcessedImage(data.result);
        toast.success("Background removed with AI successfully!");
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
          
          const corners = [
            { x: 0, y: 0 },
            { x: img.width - 1, y: 0 },
            { x: 0, y: img.height - 1 },
            { x: img.width - 1, y: img.height - 1 }
          ];
          
          let bgR = 0, bgG = 0, bgB = 0;
          for (const corner of corners) {
            const i = (corner.y * img.width + corner.x) * 4;
            bgR += data[i];
            bgG += data[i + 1];
            bgB += data[i + 2];
          }
          bgR /= 4;
          bgG /= 4;
          bgB /= 4;
          
          const thresholdValue = threshold[0] * 3;
          
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            
            const diff = Math.abs(r - bgR) + Math.abs(g - bgG) + Math.abs(b - bgB);
            
            if (diff < thresholdValue) {
              data[i + 3] = 0;
            } else if (diff < thresholdValue * 1.5) {
              data[i + 3] = Math.round((diff - thresholdValue) / (thresholdValue * 0.5) * 255);
            }
          }
          
          ctx.putImageData(imageData, 0, 0);
          setProcessedImage(canvas.toDataURL("image/png"));
          toast.success("Background removed successfully!");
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
    link.download = `${fileName || "no-background"}.png`;
    link.href = processedImage;
    link.click();
  };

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
            <span className="text-muted-foreground">Click to upload image</span>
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
                  <Sparkles className="h-4 w-4 text-primary" />
                  Result (Transparent)
                </Label>
                <div 
                  className="border rounded-xl p-4 overflow-hidden" 
                  style={{ 
                    background: 'repeating-conic-gradient(hsl(var(--muted)) 0% 25%, hsl(var(--card)) 0% 50%) 50% / 20px 20px' 
                  }}
                >
                  <img src={processedImage} alt="Processed" className="max-h-64 mx-auto rounded-lg shadow-md" />
                </div>
              </motion.div>
            )}
          </div>

          <div className="p-4 rounded-xl bg-secondary/30 border border-border">
            <Label className="mb-3 block text-sm font-medium">Sensitivity: {threshold[0]}%</Label>
            <Slider 
              value={threshold} 
              onValueChange={setThreshold} 
              min={5} 
              max={80} 
              step={5}
              className="py-2"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Lower = more precise, Higher = removes more background
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button 
              onClick={removeBackground} 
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
                  Remove Background with AI
                </>
              )}
            </Button>
            
            {processedImage && (
              <Button onClick={download} variant="outline" className="h-12 gap-2">
                <Download className="h-5 w-5" />
                Download PNG
              </Button>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

const BackgroundRemover = () => {
  const faqs = [
    { question: "How does AI background removal work?", answer: "Our AI analyzes the image to detect the subject and automatically removes the background, creating a transparent PNG. It uses advanced machine learning to handle complex edges like hair and transparent objects." },
    { question: "What images work best?", answer: "Images with clear subjects work best. The AI can handle complex backgrounds and subjects better than traditional methods, including hair, fur, and semi-transparent objects." },
    { question: "Is my image secure?", answer: "Yes, your image is processed securely through our AI servers and is immediately deleted after processing. We do not store or share your images." },
    { question: "Why are some edges rough?", answer: "Very complex edges may require adjustment of the sensitivity slider. For best results, try different threshold values to find the optimal setting for your specific image." },
    { question: "What format is the output?", answer: "The output is always PNG format to preserve transparency. You can use the transparent image on any new background." }
  ];

  const howItWorks = [
    { step: 1, title: "Upload Image", description: "Upload a photo with a background you want to remove." },
    { step: 2, title: "AI Processing", description: "Our advanced AI detects and removes the background automatically." },
    { step: 3, title: "Download Result", description: "Get your image with transparent background in PNG format." }
  ];

  return (
    <>
      <Helmet>
        <title>AI Background Remover - Remove Image Background Instantly | Toolnix</title>
        <meta name="description" content="Remove image backgrounds instantly using AI. Automatic subject detection with adjustable sensitivity. Premium AI feature for professional results." />
      </Helmet>
      <ToolLayout
        title="AI Background Remover"
        description="Remove backgrounds from images automatically with AI"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai background remover", "remove background", "transparent background", "photo editor", "cutout", "image background", "ai image processing"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI Background Remover" toolSlug="ai-background-remover">
          <BackgroundRemoverTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default BackgroundRemover;
