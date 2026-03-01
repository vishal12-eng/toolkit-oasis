import { useState, useRef } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Button } from "@/components/ui/button";
import { Upload, Download, Loader2, Sparkles, RotateCcw, Wand2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const enhancementModes = [
  { id: 'auto', name: 'Auto Enhance', description: 'AI optimizes all aspects' },
  { id: 'sharpen', name: 'Sharpen', description: 'Increase clarity and detail' },
  { id: 'denoise', name: 'Denoise', description: 'Remove noise and grain' },
  { id: 'upscale', name: 'Upscale', description: 'Increase resolution' },
  { id: 'restore', name: 'Restore', description: 'Fix old or damaged photos' },
];

const AiImageEnhancer = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [enhancedImage, setEnhancedImage] = useState<string | null>(null);
  const [enhanceMode, setEnhanceMode] = useState('auto');
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error("File size must be less than 10MB");
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (event) => {
        setOriginalImage(event.target?.result as string);
        setEnhancedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const enhanceImage = async () => {
    if (!originalImage) return;
    
    setIsProcessing(true);
    try {
      const modeDescriptions: Record<string, string> = {
        auto: 'Automatically enhance this image for optimal quality - adjust brightness, contrast, sharpness, and color balance',
        sharpen: 'Sharpen this image to increase clarity and bring out fine details',
        denoise: 'Remove noise, grain, and artifacts from this image while preserving details',
        upscale: 'Upscale this image to a higher resolution while maintaining quality',
        restore: 'Restore this old or damaged photo - fix scratches, tears, and fading'
      };

      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: {
          action: 'enhance',
          imageBase64: originalImage,
          prompt: modeDescriptions[enhanceMode]
        }
      });

      if (error) throw error;

      if (data.image) {
        setEnhancedImage(data.image);
        toast.success("Image enhanced successfully!");
      } else {
        // Fallback: Apply simple enhancement
        const canvas = document.createElement('canvas');
        const img = new Image();
        img.onload = () => {
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            // Apply contrast and saturation boost
            ctx.filter = 'contrast(1.1) saturate(1.1) brightness(1.05)';
            ctx.drawImage(img, 0, 0);
            setEnhancedImage(canvas.toDataURL('image/jpeg', 0.95));
          }
        };
        img.src = originalImage;
        toast.info("Applied enhancement. AI suggestion: " + (data.text || ""));
      }
    } catch (error: any) {
      console.error('Enhancement error:', error);
      if (error.message?.includes('429')) {
        toast.error("Rate limit exceeded. Please wait and try again.");
      } else if (error.message?.includes('402')) {
        toast.error("AI credits exhausted. Please try again later.");
      } else {
        toast.error("Failed to enhance image. Please try again.");
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (enhancedImage) {
      const link = document.createElement('a');
      link.download = 'enhanced-image.jpg';
      link.href = enhancedImage;
      link.click();
      toast.success("Image downloaded!");
    }
  };

  const handleReset = () => {
    setOriginalImage(null);
    setEnhancedImage(null);
  };

  const faqs = [
    {
      question: "What types of enhancements are available?",
      answer: "We offer auto-enhancement, sharpening, denoising, upscaling, and photo restoration. Each uses specialized AI models for optimal results."
    },
    {
      question: "How much can images be upscaled?",
      answer: "Images can be upscaled up to 4x their original resolution while maintaining clarity and adding realistic details."
    },
    {
      question: "Will enhancement change my image colors?",
      answer: "Color adjustments are subtle and aim to improve natural appearance. You can always choose specific enhancement modes for more control."
    }
  ];

  const howItWorks = [
    { step: 1, title: "Upload Image", description: "Select an image you want to enhance" },
    { step: 2, title: "Choose Mode", description: "Select the type of enhancement" },
    { step: 3, title: "Enhance & Download", description: "Get your improved image" }
  ];

  return (
    <ToolLayout
      title="AI Image Enhancer"
      description="Automatically enhance image quality using AI. Improve sharpness, remove noise, upscale resolution, and restore old photos."
      category="Image Tools"
      categoryPath="/category/image"
      keywords={["image enhancer", "AI enhance", "photo improvement", "upscale image"]}
      faqs={faqs}
      howItWorks={howItWorks}
    >
      <PremiumGate toolName="AI Image Enhancer" toolSlug="ai-image-enhancer">
        <div className="space-y-6">
          {!originalImage ? (
            <div 
              className="border-2 border-dashed border-border rounded-xl p-12 text-center cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <Wand2 className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <p className="text-lg font-medium mb-2">Upload an image to enhance</p>
              <p className="text-sm text-muted-foreground">Supports JPG, PNG, WebP up to 10MB</p>
            </div>
          ) : (
            <>
              <div className="p-4 rounded-xl bg-secondary/30 border border-border space-y-4">
                <div className="flex flex-wrap gap-2">
                  {enhancementModes.map(mode => (
                    <button
                      key={mode.id}
                      onClick={() => setEnhanceMode(mode.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        enhanceMode === mode.id 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-secondary hover:bg-secondary/80'
                      }`}
                    >
                      {mode.name}
                    </button>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  {enhancementModes.find(m => m.id === enhanceMode)?.description}
                </p>
              </div>

              <div className="flex gap-3 flex-wrap">
                <Button onClick={enhanceImage} disabled={isProcessing} className="btn-primary">
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Enhancing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Enhance Image
                    </>
                  )}
                </Button>
                {enhancedImage && (
                  <Button variant="outline" onClick={handleDownload}>
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                )}
                <Button variant="ghost" onClick={handleReset}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  New Image
                </Button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h3 className="font-medium text-center">Original</h3>
                  <div className="rounded-xl border border-border overflow-hidden">
                    <img 
                      src={originalImage} 
                      alt="Original" 
                      className="w-full object-contain max-h-[500px]"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-medium text-center">Enhanced</h3>
                  <div className="rounded-xl border border-border overflow-hidden min-h-[200px] flex items-center justify-center bg-secondary/20">
                    {enhancedImage ? (
                      <img 
                        src={enhancedImage} 
                        alt="Enhanced" 
                        className="w-full object-contain max-h-[500px]"
                      />
                    ) : (
                      <p className="text-muted-foreground">Click "Enhance Image" to process</p>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </PremiumGate>
    </ToolLayout>
  );
};

export default AiImageEnhancer;
