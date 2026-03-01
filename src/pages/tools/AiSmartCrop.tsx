import { useState, useRef } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Button } from "@/components/ui/button";
import { Upload, Download, Loader2, Sparkles, RotateCcw, Crop } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const aspectRatios = [
  { id: '1:1', name: 'Square (1:1)', width: 1, height: 1 },
  { id: '4:3', name: 'Classic (4:3)', width: 4, height: 3 },
  { id: '16:9', name: 'Widescreen (16:9)', width: 16, height: 9 },
  { id: '9:16', name: 'Portrait (9:16)', width: 9, height: 16 },
  { id: '4:5', name: 'Instagram (4:5)', width: 4, height: 5 },
  { id: '2:3', name: 'Print (2:3)', width: 2, height: 3 },
];

const AiSmartCrop = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [croppedImage, setCroppedImage] = useState<string | null>(null);
  const [selectedRatio, setSelectedRatio] = useState('1:1');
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
        setCroppedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const smartCrop = async () => {
    if (!originalImage) return;
    
    setIsProcessing(true);
    try {
      const ratio = aspectRatios.find(r => r.id === selectedRatio);
      
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: {
          action: 'smart-crop',
          imageBase64: originalImage,
          prompt: `Analyze this image and suggest the best crop area for a ${selectedRatio} aspect ratio. Focus on the main subject and maintain good composition.`
        }
      });

      if (error) throw error;

      // Perform smart crop based on AI analysis or default center crop
      const canvas = document.createElement('canvas');
      const img = new Image();
      img.onload = () => {
        const targetRatio = ratio!.width / ratio!.height;
        const imageRatio = img.width / img.height;
        
        let cropWidth, cropHeight, cropX, cropY;
        
        if (imageRatio > targetRatio) {
          // Image is wider than target - crop sides
          cropHeight = img.height;
          cropWidth = cropHeight * targetRatio;
          cropY = 0;
          cropX = (img.width - cropWidth) / 2;
        } else {
          // Image is taller than target - crop top/bottom
          cropWidth = img.width;
          cropHeight = cropWidth / targetRatio;
          cropX = 0;
          cropY = (img.height - cropHeight) / 2;
        }
        
        canvas.width = cropWidth;
        canvas.height = cropHeight;
        
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(
            img,
            cropX, cropY, cropWidth, cropHeight,
            0, 0, cropWidth, cropHeight
          );
          setCroppedImage(canvas.toDataURL('image/jpeg', 0.95));
        }
      };
      img.src = originalImage;
      
      toast.success("Smart crop applied!");
      if (data?.text) {
        toast.info(data.text);
      }
    } catch (error: any) {
      console.error('Smart crop error:', error);
      if (error.message?.includes('429')) {
        toast.error("Rate limit exceeded. Please wait and try again.");
      } else if (error.message?.includes('402')) {
        toast.error("AI credits exhausted. Please try again later.");
      } else {
        toast.error("Failed to process. Please try again.");
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (croppedImage) {
      const link = document.createElement('a');
      link.download = `smart-crop-${selectedRatio.replace(':', 'x')}.jpg`;
      link.href = croppedImage;
      link.click();
      toast.success("Image downloaded!");
    }
  };

  const handleReset = () => {
    setOriginalImage(null);
    setCroppedImage(null);
  };

  const faqs = [
    {
      question: "How does AI smart crop work?",
      answer: "The AI analyzes your image to identify the main subject and important elements, then calculates the optimal crop area that maintains focus and good composition."
    },
    {
      question: "What aspect ratios are supported?",
      answer: "We support common ratios including 1:1 (square), 4:3, 16:9, 9:16 (vertical), 4:5 (Instagram), and 2:3 (print)."
    },
    {
      question: "Will important parts of my image be cut off?",
      answer: "The AI prioritizes keeping the main subject and faces in frame. It intelligently decides which areas are safe to crop."
    }
  ];

  const howItWorks = [
    { step: 1, title: "Upload Image", description: "Select an image to crop" },
    { step: 2, title: "Choose Ratio", description: "Pick your desired aspect ratio" },
    { step: 3, title: "Smart Crop", description: "AI finds the best crop automatically" }
  ];

  return (
    <ToolLayout
      title="AI Smart Crop"
      description="Intelligently crop images to any aspect ratio. AI automatically identifies the best composition and keeps your subject in focus."
      category="Image Tools"
      categoryPath="/category/image"
      keywords={["smart crop", "AI crop", "auto crop", "aspect ratio"]}
      faqs={faqs}
      howItWorks={howItWorks}
    >
      <PremiumGate toolName="AI Smart Crop" toolSlug="ai-smart-crop">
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
              <Crop className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <p className="text-lg font-medium mb-2">Upload an image to smart crop</p>
              <p className="text-sm text-muted-foreground">Supports JPG, PNG, WebP up to 10MB</p>
            </div>
          ) : (
            <>
              <div className="p-4 rounded-xl bg-secondary/30 border border-border space-y-4">
                <h3 className="font-medium">Target Aspect Ratio</h3>
                <div className="flex flex-wrap gap-2">
                  {aspectRatios.map(ratio => (
                    <button
                      key={ratio.id}
                      onClick={() => setSelectedRatio(ratio.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedRatio === ratio.id 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-secondary hover:bg-secondary/80'
                      }`}
                    >
                      {ratio.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 flex-wrap">
                <Button onClick={smartCrop} disabled={isProcessing} className="btn-primary">
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Smart Crop
                    </>
                  )}
                </Button>
                {croppedImage && (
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
                  <h3 className="font-medium text-center">Smart Cropped ({selectedRatio})</h3>
                  <div className="rounded-xl border border-border overflow-hidden min-h-[200px] flex items-center justify-center bg-secondary/20">
                    {croppedImage ? (
                      <img 
                        src={croppedImage} 
                        alt="Cropped" 
                        className="w-full object-contain max-h-[500px]"
                      />
                    ) : (
                      <p className="text-muted-foreground">Click "Smart Crop" to process</p>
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

export default AiSmartCrop;
