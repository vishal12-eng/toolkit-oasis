import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Upload, Download, Palette, Loader2 } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ImageColorizer = () => {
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
        
        // Color mappings based on mode
        const getColor = (gray: number): { r: number; g: number; b: number } => {
          const normalized = gray / 255;
          
          switch (colorMode) {
            case "warm":
              // Warm sepia-like tones
              return {
                r: Math.min(255, gray + 40 * strength),
                g: gray,
                b: Math.max(0, gray - 30 * strength)
              };
            
            case "cool":
              // Cool blue tones
              return {
                r: Math.max(0, gray - 20 * strength),
                g: gray,
                b: Math.min(255, gray + 40 * strength)
              };
            
            case "vintage":
              // Vintage photo look
              return {
                r: Math.min(255, gray * (1 + 0.2 * strength)),
                g: gray * (1 + 0.1 * strength),
                b: gray * (1 - 0.1 * strength)
              };
            
            case "auto":
            default:
              // Automatic colorization based on luminance
              // Simulate natural colors based on brightness
              if (normalized < 0.3) {
                // Shadows - add blue/purple tint
                return {
                  r: gray * (1 - 0.1 * strength),
                  g: gray * (1 - 0.05 * strength),
                  b: Math.min(255, gray * (1 + 0.15 * strength))
                };
              } else if (normalized < 0.6) {
                // Midtones - add warmth
                return {
                  r: Math.min(255, gray * (1 + 0.1 * strength)),
                  g: gray * (1 + 0.05 * strength),
                  b: gray
                };
              } else {
                // Highlights - add warm yellow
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
          
          // Calculate grayscale value
          const gray = 0.299 * r + 0.587 * g + 0.114 * b;
          
          // Check if pixel is already mostly grayscale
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
    link.download = `${fileName || "colorized"}.jpg`;
    link.href = processedImage;
    link.click();
  };

  const faqs = [
    { question: "How does image colorization work?", answer: "Our tool analyzes grayscale values in your image and applies color based on the selected mode. It uses luminance-based color mapping to add realistic-looking colors to black and white photos." },
    { question: "Does this work on all images?", answer: "This tool works best on black and white or grayscale images. Already colored images will only be slightly affected in grayscale regions." },
    { question: "Which color mode should I use?", answer: "Use 'Auto' for natural-looking results, 'Warm' for sepia tones, 'Cool' for blue tints, and 'Vintage' for an old photo aesthetic." },
    { question: "Is this AI-powered?", answer: "This is a algorithmic colorization tool using luminance-based color mapping. For AI-powered colorization with more realistic results, specialized services are available." },
    { question: "Is my image uploaded anywhere?", answer: "No, all processing happens locally in your browser. Your images are never uploaded to any server." }
  ];

  const howItWorks = [
    { step: 1, title: "Upload B&W Image", description: "Upload a black and white or grayscale photo you want to colorize." },
    { step: 2, title: "Choose Color Mode", description: "Select a colorization style: Auto, Warm, Cool, or Vintage." },
    { step: 3, title: "Adjust & Download", description: "Fine-tune intensity and download your colorized image." }
  ];

  return (
    <>
      <Helmet>
        <title>Image Colorizer - Colorize Black & White Photos Online | Toolnix</title>
        <meta name="description" content="Add color to black and white photos online. Multiple color modes including auto, warm, cool, and vintage styles. Free, no signup required." />
      </Helmet>
      <ToolLayout
        title="Image Colorizer"
        description="Add color to black and white photos with various color modes"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["image colorizer", "colorize photo", "black and white to color", "photo colorization", "add color", "vintage photo"]}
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
                <span>Click to upload black & white image</span>
              </div>
            </Button>
          </div>

          {image && (
            <>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label className="mb-2 block">Original Image</Label>
                  <div className="border rounded-lg p-2 bg-secondary/30">
                    <img src={image} alt="Original" className="max-h-64 mx-auto rounded" />
                  </div>
                </div>
                
                {processedImage && (
                  <div>
                    <Label className="mb-2 block">Colorized Image</Label>
                    <div className="border rounded-lg p-2 bg-secondary/30">
                      <img src={processedImage} alt="Colorized" className="max-h-64 mx-auto rounded" />
                    </div>
                  </div>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label className="mb-2 block">Color Mode</Label>
                  <Select value={colorMode} onValueChange={setColorMode}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select color mode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto">Auto (Natural)</SelectItem>
                      <SelectItem value="warm">Warm (Sepia)</SelectItem>
                      <SelectItem value="cool">Cool (Blue)</SelectItem>
                      <SelectItem value="vintage">Vintage</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="mb-2 block">Intensity: {intensity[0]}%</Label>
                  <Slider 
                    value={intensity} 
                    onValueChange={setIntensity} 
                    min={10} 
                    max={100} 
                    step={5} 
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button onClick={colorize} disabled={isProcessing} className="flex-1">
                  {isProcessing ? (
                    <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Processing...</>
                  ) : (
                    <><Palette className="h-4 w-4 mr-2" />Colorize Image</>
                  )}
                </Button>
                
                {processedImage && (
                  <Button onClick={download} variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Download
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

export default ImageColorizer;
