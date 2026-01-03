import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Upload, Download, Scissors, Loader2 } from "lucide-react";
import { Slider } from "@/components/ui/slider";

const BackgroundRemover = () => {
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
        
        // Sample corners to detect background color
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
        
        // Remove pixels similar to background color
        const thresholdValue = threshold[0] * 3;
        
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          
          const diff = Math.abs(r - bgR) + Math.abs(g - bgG) + Math.abs(b - bgB);
          
          if (diff < thresholdValue) {
            // Make pixel transparent
            data[i + 3] = 0;
          } else if (diff < thresholdValue * 1.5) {
            // Partial transparency for smoother edges
            data[i + 3] = Math.round((diff - thresholdValue) / (thresholdValue * 0.5) * 255);
          }
        }
        
        // Edge refinement pass
        const width = canvas.width;
        const height = canvas.height;
        
        for (let y = 1; y < height - 1; y++) {
          for (let x = 1; x < width - 1; x++) {
            const i = (y * width + x) * 4;
            
            if (data[i + 3] > 0 && data[i + 3] < 255) {
              // Check neighbors for smoother edges
              let transparentCount = 0;
              for (let dy = -1; dy <= 1; dy++) {
                for (let dx = -1; dx <= 1; dx++) {
                  const ni = ((y + dy) * width + (x + dx)) * 4;
                  if (data[ni + 3] === 0) transparentCount++;
                }
              }
              
              if (transparentCount >= 5) {
                data[i + 3] = Math.round(data[i + 3] * 0.5);
              }
            }
          }
        }
        
        ctx.putImageData(imageData, 0, 0);
        setProcessedImage(canvas.toDataURL("image/png"));
        toast.success("Background removed successfully!");
        setIsProcessing(false);
      };
      img.src = image;
    } catch (error) {
      toast.error("Failed to process image");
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

  const faqs = [
    { question: "How does background removal work?", answer: "Our tool analyzes the image corners to detect the background color, then removes pixels that match this color while preserving the main subject with smooth edge transitions." },
    { question: "What images work best?", answer: "Images with solid or relatively uniform backgrounds work best. Photos with clear contrast between the subject and background produce the best results." },
    { question: "Is my image uploaded anywhere?", answer: "No, all processing happens locally in your browser. Your images are never uploaded to any server, ensuring complete privacy." },
    { question: "Why are some edges rough?", answer: "Complex edges like hair or transparent objects are challenging. Try adjusting the threshold slider for better results, or use professional software for complex images." },
    { question: "What format is the output?", answer: "The output is always PNG format to preserve transparency. The transparent background allows you to place the subject on any new background." }
  ];

  const howItWorks = [
    { step: 1, title: "Upload Image", description: "Upload a photo with a background you want to remove." },
    { step: 2, title: "Adjust Threshold", description: "Fine-tune the sensitivity slider for best results with your specific image." },
    { step: 3, title: "Download Result", description: "Get your image with transparent background in PNG format." }
  ];

  return (
    <>
      <Helmet>
        <title>Background Remover - Remove Image Background Online Free | Toolnix</title>
        <meta name="description" content="Remove image backgrounds online for free. Automatic background detection with adjustable sensitivity. No signup required." />
      </Helmet>
      <ToolLayout
        title="Background Remover"
        description="Remove backgrounds from images automatically"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["background remover", "remove background", "transparent background", "photo editor", "cutout", "image background"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <div className="space-y-6">
          <div>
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
              className="w-full h-32 border-dashed"
            >
              <div className="flex flex-col items-center gap-2">
                <Upload className="h-8 w-8" />
                <span>Click to upload image</span>
              </div>
            </Button>
          </div>

          {image && (
            <>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label className="mb-2 block">Original Image</Label>
                  <div className="border rounded-lg p-2 bg-[#1a1a1a]">
                    <img src={image} alt="Original" className="max-h-64 mx-auto rounded" />
                  </div>
                </div>
                
                {processedImage && (
                  <div>
                    <Label className="mb-2 block">Result (Transparent)</Label>
                    <div 
                      className="border rounded-lg p-2" 
                      style={{ 
                        background: 'repeating-conic-gradient(#808080 0% 25%, #fff 0% 50%) 50% / 20px 20px' 
                      }}
                    >
                      <img src={processedImage} alt="Processed" className="max-h-64 mx-auto rounded" />
                    </div>
                  </div>
                )}
              </div>

              <div>
                <Label className="mb-2 block">Sensitivity: {threshold[0]}%</Label>
                <Slider 
                  value={threshold} 
                  onValueChange={setThreshold} 
                  min={5} 
                  max={80} 
                  step={5} 
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Lower = more precise, Higher = removes more background
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button onClick={removeBackground} disabled={isProcessing} className="flex-1">
                  {isProcessing ? (
                    <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Processing...</>
                  ) : (
                    <><Scissors className="h-4 w-4 mr-2" />Remove Background</>
                  )}
                </Button>
                
                {processedImage && (
                  <Button onClick={download} variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Download PNG
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default BackgroundRemover;
