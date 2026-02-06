import { useState, useRef, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Upload, Download, Eraser, Undo, MousePointer2, ZoomIn, ZoomOut, Sparkles, FileImage } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const WatermarkRemoverTool = () => {
  const [image, setImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [brushSize, setBrushSize] = useState([30]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [masks, setMasks] = useState<ImageData[]>([]);
  const [zoom, setZoom] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadFormat, setDownloadFormat] = useState<"png" | "jpg" | "webp">("png");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name.replace(/\.[^.]+$/, ""));
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        imgRef.current = img;
        setImage(reader.result as string);
        setProcessedImage(null);
        setMasks([]);
        setZoom(1);
        
        setTimeout(() => {
          if (canvasRef.current && maskCanvasRef.current) {
            canvasRef.current.width = img.width;
            canvasRef.current.height = img.height;
            maskCanvasRef.current.width = img.width;
            maskCanvasRef.current.height = img.height;
            
            const ctx = canvasRef.current.getContext("2d");
            if (ctx) {
              ctx.drawImage(img, 0, 0);
            }
            
            const maskCtx = maskCanvasRef.current.getContext("2d");
            if (maskCtx) {
              maskCtx.clearRect(0, 0, img.width, img.height);
            }
          }
        }, 100);
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  const getCanvasCoords = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = maskCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const maskCtx = maskCanvasRef.current?.getContext("2d");
    if (!maskCtx) return;
    
    if (maskCanvasRef.current) {
      const currentMask = maskCtx.getImageData(0, 0, maskCanvasRef.current.width, maskCanvasRef.current.height);
      setMasks(prev => [...prev, currentMask]);
    }
    
    setIsDrawing(true);
    const { x, y } = getCanvasCoords(e);
    
    maskCtx.beginPath();
    maskCtx.arc(x, y, brushSize[0] / 2, 0, Math.PI * 2);
    maskCtx.fillStyle = "rgba(255, 0, 0, 0.5)";
    maskCtx.fill();
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const maskCtx = maskCanvasRef.current?.getContext("2d");
    if (!maskCtx) return;
    
    const { x, y } = getCanvasCoords(e);
    
    maskCtx.beginPath();
    maskCtx.arc(x, y, brushSize[0] / 2, 0, Math.PI * 2);
    maskCtx.fillStyle = "rgba(255, 0, 0, 0.5)";
    maskCtx.fill();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const undo = () => {
    if (masks.length === 0) return;
    
    const maskCtx = maskCanvasRef.current?.getContext("2d");
    if (!maskCtx) return;
    
    const previousMask = masks[masks.length - 1];
    maskCtx.putImageData(previousMask, 0, 0);
    setMasks(prev => prev.slice(0, -1));
    toast.success("Undone last brush stroke");
  };

  const processImage = useCallback(async () => {
    if (!canvasRef.current || !maskCanvasRef.current || !imgRef.current || !image) return;
    
    setIsProcessing(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'watermark_removal',
          image: image,
        }
      });

      if (error) throw error;

      if (data?.result) {
        setProcessedImage(data.result);
        toast.success("Watermark removed with AI successfully!");
      } else {
        // Fallback to local processing
        const canvas = canvasRef.current;
        const maskCanvas = maskCanvasRef.current;
        const ctx = canvas.getContext("2d");
        const maskCtx = maskCanvas.getContext("2d");
        
        if (!ctx || !maskCtx) return;
        
        const maskData = maskCtx.getImageData(0, 0, maskCanvas.width, maskCanvas.height);
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        
        const width = canvas.width;
        const height = canvas.height;
        const data = imgData.data;
        const mask = maskData.data;
        
        const maskedPixels: { x: number; y: number }[] = [];
        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const i = (y * width + x) * 4;
            if (mask[i] > 100) {
              maskedPixels.push({ x, y });
            }
          }
        }
        
        for (let pass = 0; pass < 5; pass++) {
          for (const pixel of maskedPixels) {
            const { x, y } = pixel;
            const i = (y * width + x) * 4;
            
            let r = 0, g = 0, b = 0, count = 0;
            const radius = 3 + pass * 2;
            
            for (let dy = -radius; dy <= radius; dy++) {
              for (let dx = -radius; dx <= radius; dx++) {
                const nx = x + dx;
                const ny = y + dy;
                
                if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
                  const ni = (ny * width + nx) * 4;
                  
                  if (mask[ni] < 50 || Math.abs(dx) + Math.abs(dy) > radius / 2) {
                    const weight = 1 / (Math.abs(dx) + Math.abs(dy) + 1);
                    r += data[ni] * weight;
                    g += data[ni + 1] * weight;
                    b += data[ni + 2] * weight;
                    count += weight;
                  }
                }
              }
            }
            
            if (count > 0) {
              data[i] = r / count;
              data[i + 1] = g / count;
              data[i + 2] = b / count;
            }
          }
        }
        
        ctx.putImageData(imgData, 0, 0);
        setProcessedImage(canvas.toDataURL("image/png"));
        toast.success("Watermark removed successfully!");
      }
      
      const maskCtx = maskCanvasRef.current?.getContext("2d");
      if (maskCtx) {
        maskCtx.clearRect(0, 0, maskCanvasRef.current!.width, maskCanvasRef.current!.height);
      }
      setMasks([]);
    } catch (error) {
      console.error('Error processing image:', error);
      toast.error("Failed to process image. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  }, [image]);

  const download = (format: "png" | "jpg" | "webp" = downloadFormat) => {
    if (!processedImage) return;
    
    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      
      if (!ctx) return;
      
      // For JPG, add white background since it doesn't support transparency
      if (format === "jpg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      
      ctx.drawImage(img, 0, 0);
      
      const mimeType = format === "jpg" ? "image/jpeg" : format === "webp" ? "image/webp" : "image/png";
      const quality = format === "jpg" ? 0.92 : format === "webp" ? 0.9 : 1;
      
      const link = document.createElement("a");
      link.download = `${fileName || "watermark-removed"}.${format}`;
      link.href = canvas.toDataURL(mimeType, quality);
      link.click();
      
      toast.success(`Downloaded as ${format.toUpperCase()}!`);
    };
    img.src = processedImage;
  };

  const resetCanvas = () => {
    if (!imgRef.current || !canvasRef.current || !maskCanvasRef.current) return;
    
    const ctx = canvasRef.current.getContext("2d");
    const maskCtx = maskCanvasRef.current.getContext("2d");
    
    if (ctx) {
      ctx.drawImage(imgRef.current, 0, 0);
    }
    if (maskCtx) {
      maskCtx.clearRect(0, 0, maskCanvasRef.current.width, maskCanvasRef.current.height);
    }
    
    setMasks([]);
    setProcessedImage(null);
    toast.success("Canvas reset");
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
            <span className="text-muted-foreground">Click to upload image with watermark</span>
          </div>
        </Button>
      </motion.div>

      {image && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-4"
        >
          <div className="flex flex-wrap items-center gap-4 p-4 rounded-xl bg-secondary/30 border border-border">
            <div className="flex-1 min-w-[200px]">
              <Label className="mb-2 block text-sm">Brush Size: {brushSize[0]}px</Label>
              <Slider 
                value={brushSize} 
                onValueChange={setBrushSize} 
                min={5} 
                max={100} 
                step={5}
                className="py-2"
              />
            </div>
            
            <div className="flex gap-2 items-center">
              <Button variant="outline" size="icon" onClick={() => setZoom(z => Math.max(0.25, z - 0.25))} className="h-9 w-9">
                <ZoomOut className="h-4 w-4" />
              </Button>
              <span className="flex items-center px-3 text-sm font-medium min-w-[60px] justify-center">{Math.round(zoom * 100)}%</span>
              <Button variant="outline" size="icon" onClick={() => setZoom(z => Math.min(2, z + 0.25))} className="h-9 w-9">
                <ZoomIn className="h-4 w-4" />
              </Button>
            </div>
            
            <Button variant="outline" onClick={undo} disabled={masks.length === 0} className="gap-2">
              <Undo className="h-4 w-4" />
              Undo
            </Button>
            
            <Button variant="outline" onClick={resetCanvas}>
              Reset
            </Button>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/20 text-sm">
            <MousePointer2 className="h-5 w-5 text-primary flex-shrink-0" />
            <span className="text-muted-foreground">Paint over the watermark areas with your mouse, then click "Remove with AI"</span>
          </div>

          <div 
            ref={containerRef}
            className="relative overflow-auto border rounded-xl bg-card max-h-[500px] shadow-lg"
            style={{ cursor: 'crosshair' }}
          >
            <div 
              className="relative inline-block"
              style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}
            >
              <canvas ref={canvasRef} className="block" />
              <canvas
                ref={maskCanvasRef}
                className="absolute top-0 left-0"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
              />
            </div>
          </div>

          <Button 
            onClick={processImage} 
            disabled={isProcessing}
            className="w-full btn-primary h-12 text-base gap-2"
          >
            {isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary-foreground border-t-transparent" />
                Processing with AI...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5" />
                Remove Watermark with AI
              </>
            )}
          </Button>
        </motion.div>
      )}

      {processedImage && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border-primary/30 bg-gradient-to-br from-card to-primary/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-full bg-primary/20">
                    <Sparkles className="h-4 w-4 text-primary" />
                  </div>
                  <Label className="text-lg font-semibold">Processed Image</Label>
                </div>
                <div className="flex items-center gap-3">
                  <Select value={downloadFormat} onValueChange={(v) => setDownloadFormat(v as "png" | "jpg" | "webp")}>
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="png">PNG</SelectItem>
                      <SelectItem value="jpg">JPG</SelectItem>
                      <SelectItem value="webp">WebP</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button onClick={() => download()} className="gap-2">
                    <Download className="h-4 w-4" />
                    Download {downloadFormat.toUpperCase()}
                  </Button>
                </div>
              </div>
              
              {/* Better image preview with checkered background for transparency */}
              <div 
                className="relative rounded-lg overflow-hidden border border-border"
                style={{ 
                  background: 'repeating-conic-gradient(hsl(var(--muted)) 0% 25%, hsl(var(--card)) 0% 50%) 50% / 16px 16px' 
                }}
              >
                <img 
                  src={processedImage} 
                  alt="Processed - Watermark Removed" 
                  className="max-h-96 w-full object-contain"
                />
              </div>
              
              {/* Quick download buttons */}
              <div className="flex flex-wrap gap-2 mt-4 justify-center">
                <Button variant="outline" size="sm" onClick={() => download("png")} className="gap-1.5">
                  <FileImage className="h-4 w-4" />
                  PNG (Transparent)
                </Button>
                <Button variant="outline" size="sm" onClick={() => download("jpg")} className="gap-1.5">
                  <FileImage className="h-4 w-4" />
                  JPG (White BG)
                </Button>
                <Button variant="outline" size="sm" onClick={() => download("webp")} className="gap-1.5">
                  <FileImage className="h-4 w-4" />
                  WebP (Smaller)
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

const WatermarkRemover = () => {
  const faqs = [
    { question: "How does the AI watermark remover work?", answer: "Our tool uses advanced AI content-aware fill technology. You paint over the watermark area, and the AI analyzes surrounding pixels to intelligently fill in the marked region, blending seamlessly with the background." },
    { question: "What types of watermarks can be removed?", answer: "This AI tool works best with semi-transparent text watermarks, logos, and stamps on various backgrounds. The AI can handle complex patterns better than traditional methods." },
    { question: "Is my image uploaded to a server?", answer: "The image is processed securely through our AI servers but is not stored. All processing is done in real-time and the image is immediately deleted after processing." },
    { question: "What's the best brush size to use?", answer: "Use a brush size slightly larger than the watermark elements. For thin text, use a smaller brush (20-40px). For larger logos, increase the brush size accordingly." },
    { question: "Can I remove multiple watermarks?", answer: "Yes! Paint over all watermark areas before clicking 'Remove Watermark'. You can use the undo feature if you make a mistake." }
  ];

  const howItWorks = [
    { step: 1, title: "Upload Image", description: "Upload any image containing a watermark you want to remove." },
    { step: 2, title: "Paint Over Watermark", description: "Use the brush tool to paint over the watermark areas. Adjust brush size as needed." },
    { step: 3, title: "AI Processing", description: "Click 'Remove with AI' and our advanced AI will intelligently remove the watermark." }
  ];

  return (
    <>
      <Helmet>
        <title>AI Watermark Remover - Remove Watermarks from Images | Toolnix</title>
        <meta name="description" content="Remove watermarks from images using AI-powered content-aware fill technology. Easy brush tool, undo support, zoom controls. Premium AI feature." />
      </Helmet>
      <ToolLayout
        title="AI Watermark Remover"
        description="Remove watermarks from images using AI content-aware fill technology"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai watermark remover", "remove watermark", "image editor", "content aware fill", "photo editor", "watermark eraser", "ai image processing"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <PremiumGate toolName="AI Watermark Remover" toolSlug="watermark-remover">
          <WatermarkRemoverTool />
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default WatermarkRemover;
