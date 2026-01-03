import { useState, useRef, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Upload, Download, Eraser, Undo, MousePointer2, ZoomIn, ZoomOut } from "lucide-react";
import { Slider } from "@/components/ui/slider";

const WatermarkRemover = () => {
  const [image, setImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [brushSize, setBrushSize] = useState([30]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [masks, setMasks] = useState<ImageData[]>([]);
  const [zoom, setZoom] = useState(1);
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
        
        // Initialize canvases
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
    
    // Save current state before drawing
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

  const processImage = useCallback(() => {
    if (!canvasRef.current || !maskCanvasRef.current || !imgRef.current) return;
    
    const canvas = canvasRef.current;
    const maskCanvas = maskCanvasRef.current;
    const ctx = canvas.getContext("2d");
    const maskCtx = maskCanvas.getContext("2d");
    
    if (!ctx || !maskCtx) return;
    
    // Get mask data
    const maskData = maskCtx.getImageData(0, 0, maskCanvas.width, maskCanvas.height);
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    
    // Simple inpainting algorithm: content-aware fill using surrounding pixels
    const width = canvas.width;
    const height = canvas.height;
    const data = imgData.data;
    const mask = maskData.data;
    
    // Find all masked pixels
    const maskedPixels: { x: number; y: number }[] = [];
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        if (mask[i] > 100) { // Red channel indicates mask
          maskedPixels.push({ x, y });
        }
      }
    }
    
    // Iterative inpainting - multiple passes for smoother results
    for (let pass = 0; pass < 5; pass++) {
      for (const pixel of maskedPixels) {
        const { x, y } = pixel;
        const i = (y * width + x) * 4;
        
        // Get average of surrounding non-masked pixels
        let r = 0, g = 0, b = 0, count = 0;
        const radius = 3 + pass * 2;
        
        for (let dy = -radius; dy <= radius; dy++) {
          for (let dx = -radius; dx <= radius; dx++) {
            const nx = x + dx;
            const ny = y + dy;
            
            if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
              const ni = (ny * width + nx) * 4;
              
              // Use pixels that are not heavily masked or are further from center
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
    
    // Apply slight blur to masked areas for smoother blending
    for (const pixel of maskedPixels) {
      const { x, y } = pixel;
      const i = (y * width + x) * 4;
      
      let r = 0, g = 0, b = 0, count = 0;
      
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          
          if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
            const ni = (ny * width + nx) * 4;
            r += data[ni];
            g += data[ni + 1];
            b += data[ni + 2];
            count++;
          }
        }
      }
      
      data[i] = r / count;
      data[i + 1] = g / count;
      data[i + 2] = b / count;
    }
    
    ctx.putImageData(imgData, 0, 0);
    setProcessedImage(canvas.toDataURL("image/png"));
    
    // Clear mask
    maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
    setMasks([]);
    
    toast.success("Watermark removed successfully!");
  }, []);

  const download = () => {
    if (!processedImage) return;
    const link = document.createElement("a");
    link.download = `${fileName || "watermark-removed"}.png`;
    link.href = processedImage;
    link.click();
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

  const faqs = [
    { question: "How does the watermark remover work?", answer: "Our tool uses content-aware fill technology. You paint over the watermark area, and the algorithm analyzes surrounding pixels to intelligently fill in the marked region, blending seamlessly with the background." },
    { question: "What types of watermarks can be removed?", answer: "This tool works best with semi-transparent text watermarks, logos, and stamps on relatively uniform backgrounds. Complex watermarks on detailed backgrounds may require multiple passes or professional software." },
    { question: "Is my image uploaded to a server?", answer: "No, all processing happens locally in your browser. Your images never leave your device, ensuring complete privacy and security." },
    { question: "What's the best brush size to use?", answer: "Use a brush size slightly larger than the watermark elements. For thin text, use a smaller brush (20-40px). For larger logos, increase the brush size accordingly." },
    { question: "Can I remove multiple watermarks?", answer: "Yes! Paint over all watermark areas before clicking 'Remove Watermark'. You can use the undo feature if you make a mistake." }
  ];

  const howItWorks = [
    { step: 1, title: "Upload Image", description: "Upload any image containing a watermark you want to remove." },
    { step: 2, title: "Paint Over Watermark", description: "Use the brush tool to paint over the watermark areas. Adjust brush size as needed." },
    { step: 3, title: "Remove & Download", description: "Click 'Remove Watermark' to process, then download your clean image." }
  ];

  return (
    <>
      <Helmet>
        <title>Watermark Remover - Remove Watermarks from Images Online Free | Toolnix</title>
        <meta name="description" content="Remove watermarks from images online for free. Easy-to-use brush tool with content-aware fill technology. No signup required, works in browser." />
      </Helmet>
      <ToolLayout
        title="Watermark Remover"
        description="Remove watermarks from images using content-aware fill technology"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["watermark remover", "remove watermark", "image editor", "content aware fill", "photo editor", "watermark eraser"]}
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
                <span>Click to upload image with watermark</span>
              </div>
            </Button>
          </div>

          {image && (
            <>
              {/* Controls */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex-1 min-w-[200px]">
                  <Label className="mb-2 block">Brush Size: {brushSize[0]}px</Label>
                  <Slider 
                    value={brushSize} 
                    onValueChange={setBrushSize} 
                    min={5} 
                    max={100} 
                    step={5} 
                  />
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" onClick={() => setZoom(z => Math.max(0.25, z - 0.25))}>
                    <ZoomOut className="h-4 w-4" />
                  </Button>
                  <span className="flex items-center px-2 text-sm">{Math.round(zoom * 100)}%</span>
                  <Button variant="outline" size="icon" onClick={() => setZoom(z => Math.min(2, z + 0.25))}>
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                </div>
                
                <Button variant="outline" onClick={undo} disabled={masks.length === 0}>
                  <Undo className="h-4 w-4 mr-2" />
                  Undo
                </Button>
                
                <Button variant="outline" onClick={resetCanvas}>
                  Reset
                </Button>
              </div>

              {/* Instructions */}
              <div className="bg-secondary/50 rounded-lg p-3 flex items-center gap-2 text-sm text-muted-foreground">
                <MousePointer2 className="h-4 w-4 flex-shrink-0" />
                <span>Paint over the watermark areas with your mouse, then click "Remove Watermark"</span>
              </div>

              {/* Canvas Container */}
              <div 
                ref={containerRef}
                className="relative overflow-auto border rounded-lg bg-[#1a1a1a] max-h-[500px]"
                style={{ cursor: 'crosshair' }}
              >
                <div 
                  className="relative inline-block"
                  style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}
                >
                  <canvas
                    ref={canvasRef}
                    className="block"
                  />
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

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <Button onClick={processImage} className="flex-1">
                  <Eraser className="h-4 w-4 mr-2" />
                  Remove Watermark
                </Button>
              </div>
            </>
          )}

          {processedImage && (
            <Card className="border-green-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <Label className="block">Processed Image</Label>
                  <Button onClick={download}>
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
                <img 
                  src={processedImage} 
                  alt="Processed" 
                  className="max-h-64 mx-auto rounded" 
                />
              </CardContent>
            </Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default WatermarkRemover;
