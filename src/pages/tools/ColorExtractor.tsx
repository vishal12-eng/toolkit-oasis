import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Upload, Copy, Palette, X } from "lucide-react";

interface ExtractedColor {
  hex: string;
  rgb: string;
  count: number;
}

const ColorExtractor = () => {
  const [image, setImage] = useState<string | null>(null);
  const [colors, setColors] = useState<ExtractedColor[]>([]);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const extractColors = (imageData: ImageData, numColors: number = 8): ExtractedColor[] => {
    const colorMap = new Map<string, number>();
    const data = imageData.data;
    const step = 4;

    for (let i = 0; i < data.length; i += step * 4) {
      const r = Math.round(data[i] / 16) * 16;
      const g = Math.round(data[i + 1] / 16) * 16;
      const b = Math.round(data[i + 2] / 16) * 16;
      const key = `${r},${g},${b}`;
      colorMap.set(key, (colorMap.get(key) || 0) + 1);
    }

    const sortedColors = Array.from(colorMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, numColors * 3);

    const uniqueColors: ExtractedColor[] = [];
    for (const [key, count] of sortedColors) {
      const [r, g, b] = key.split(",").map(Number);
      const hex = `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
      
      const isDuplicate = uniqueColors.some((c) => {
        const existingRgb = c.rgb.match(/\d+/g)?.map(Number) || [];
        return Math.abs(existingRgb[0] - r) < 32 && Math.abs(existingRgb[1] - g) < 32 && Math.abs(existingRgb[2] - b) < 32;
      });

      if (!isDuplicate) {
        uniqueColors.push({
          hex: hex.toUpperCase(),
          rgb: `rgb(${r}, ${g}, ${b})`,
          count,
        });
      }

      if (uniqueColors.length >= numColors) break;
    }

    return uniqueColors;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    setLoading(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const imgSrc = event.target?.result as string;
      setImage(imgSrc);

      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const maxSize = 200;
        const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const extractedColors = extractColors(imageData);
        setColors(extractedColors);
        setLoading(false);
      };
      img.src = imgSrc;
    };
    reader.readAsDataURL(file);
  };

  const handleCopy = (value: string) => {
    navigator.clipboard.writeText(value);
    toast.success(`Copied: ${value}`);
  };

  const handleClear = () => {
    setImage(null);
    setColors([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const faqs = [
    { question: "How does color extraction work?", answer: "The tool analyzes every pixel in your image, groups similar colors together, and identifies the most prominent colors used in the image." },
    { question: "What image formats are supported?", answer: "JPG, PNG, GIF, WebP, and most other web image formats are supported." },
    { question: "How many colors are extracted?", answer: "Up to 8 dominant colors are extracted from each image, sorted by prevalence." },
    { question: "Is my image uploaded to a server?", answer: "No, all processing happens locally in your browser. Your images never leave your device." },
  ];

  const howItWorks = [
    { step: 1, title: "Upload Image", description: "Select any image from your device." },
    { step: 2, title: "Extract Colors", description: "The tool analyzes and extracts dominant colors." },
    { step: 3, title: "Copy & Use", description: "Click any color to copy its HEX or RGB value." },
  ];

  return (
    <>
      <Helmet>
        <title>Color Palette Extractor - Extract Colors from Images | Toolnix</title>
        <meta name="description" content="Extract dominant colors from any image. Get HEX and RGB color codes from photos for your design projects." />
      </Helmet>
      <ToolLayout
        title="Color Palette Extractor"
        description="Extract dominant colors from any image"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["color extractor", "color palette", "image colors", "color picker", "design tools"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <div className="space-y-6">
          <canvas ref={canvasRef} className="hidden" />

          {!image ? (
            <div
              className="border-2 border-dashed border-border rounded-xl p-12 text-center cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-lg font-medium mb-2">Upload an Image</p>
              <p className="text-sm text-muted-foreground">Click to select or drag and drop</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="relative">
                <img
                  src={image}
                  alt="Uploaded"
                  className="max-h-64 mx-auto rounded-lg object-contain"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 bg-background/80"
                  onClick={handleClear}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {loading ? (
                <div className="text-center py-8">
                  <Palette className="w-8 h-8 mx-auto mb-4 animate-spin text-primary" />
                  <p className="text-muted-foreground">Extracting colors...</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {colors.map((color, index) => (
                    <Card key={index} className="overflow-hidden bg-secondary/50">
                      <div
                        className="h-24 w-full"
                        style={{ backgroundColor: color.hex }}
                      />
                      <CardContent className="p-3 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-sm font-medium">{color.hex}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => handleCopy(color.hex)}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs text-muted-foreground">{color.rgb}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => handleCopy(color.rgb)}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              <div className="flex justify-center">
                <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload New Image
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default ColorExtractor;
