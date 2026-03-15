import { useState, useRef, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, Eye, Palette, Info } from "lucide-react";

type ColorBlindnessType = "normal" | "protanopia" | "deuteranopia" | "tritanopia" | "achromatopsia";

interface ColorBlindnessInfo {
  name: string;
  description: string;
  prevalence: string;
}

const colorBlindnessInfo: Record<ColorBlindnessType, ColorBlindnessInfo> = {
  normal: { name: "Normal Vision", description: "Full color perception", prevalence: "~92% of population" },
  protanopia: { name: "Protanopia", description: "Red-blind, difficulty distinguishing reds and greens", prevalence: "~1% of males" },
  deuteranopia: { name: "Deuteranopia", description: "Green-blind, most common type of color blindness", prevalence: "~6% of males" },
  tritanopia: { name: "Tritanopia", description: "Blue-blind, difficulty with blues and yellows", prevalence: "~0.01% of population" },
  achromatopsia: { name: "Achromatopsia", description: "Complete color blindness, sees only grayscale", prevalence: "~0.003% of population" }
};

// Color transformation matrices for different types of color blindness
const matrices: Record<ColorBlindnessType, number[][]> = {
  normal: [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
  ],
  protanopia: [
    [0.567, 0.433, 0],
    [0.558, 0.442, 0],
    [0, 0.242, 0.758]
  ],
  deuteranopia: [
    [0.625, 0.375, 0],
    [0.7, 0.3, 0],
    [0, 0.3, 0.7]
  ],
  tritanopia: [
    [0.95, 0.05, 0],
    [0, 0.433, 0.567],
    [0, 0.475, 0.525]
  ],
  achromatopsia: [
    [0.299, 0.587, 0.114],
    [0.299, 0.587, 0.114],
    [0.299, 0.587, 0.114]
  ]
};

const ColorBlindnessSimulator = () => {
  const [selectedType, setSelectedType] = useState<ColorBlindnessType>("protanopia");
  const [inputColor, setInputColor] = useState("#3B82F6");
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const originalCanvasRef = useRef<HTMLCanvasElement>(null);

  const transformColor = (r: number, g: number, b: number, type: ColorBlindnessType): [number, number, number] => {
    const matrix = matrices[type];
    return [
      Math.min(255, Math.max(0, matrix[0][0] * r + matrix[0][1] * g + matrix[0][2] * b)),
      Math.min(255, Math.max(0, matrix[1][0] * r + matrix[1][1] * g + matrix[1][2] * b)),
      Math.min(255, Math.max(0, matrix[2][0] * r + matrix[2][1] * g + matrix[2][2] * b))
    ];
  };

  const hexToRgb = (hex: string): [number, number, number] => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
      ? [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)]
      : [0, 0, 0];
  };

  const rgbToHex = (r: number, g: number, b: number): string => {
    return "#" + [r, g, b].map(x => Math.round(x).toString(16).padStart(2, '0')).join('');
  };

  const getSimulatedColor = (type: ColorBlindnessType): string => {
    const [r, g, b] = hexToRgb(inputColor);
    const [nr, ng, nb] = transformColor(r, g, b, type);
    return rgbToHex(nr, ng, nb);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImageSrc(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (imageSrc && canvasRef.current && originalCanvasRef.current) {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current!;
        const originalCanvas = originalCanvasRef.current!;
        const ctx = canvas.getContext('2d')!;
        const originalCtx = originalCanvas.getContext('2d')!;

        const maxSize = 400;
        const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
        canvas.width = originalCanvas.width = img.width * scale;
        canvas.height = originalCanvas.height = img.height * scale;

        // Draw original
        originalCtx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Draw simulated
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
          const [r, g, b] = transformColor(data[i], data[i + 1], data[i + 2], selectedType);
          data[i] = r;
          data[i + 1] = g;
          data[i + 2] = b;
        }

        ctx.putImageData(imageData, 0, 0);
      };
      img.src = imageSrc;
    }
  }, [imageSrc, selectedType]);

  return (
    <>
      <Helmet>
        <title>Color Blindness Simulator - Test Accessibility | Toolnix</title>
        <meta name="description" content="Simulate different types of color blindness to test your designs for accessibility. See how users with color vision deficiency perceive your colors and images." />
        <link rel="canonical" href="https://toolnix.scalestacktechnologies.online/tools/color-blindness-simulator" />
      </Helmet>
      <ToolLayout
        title="Color Blindness Simulator"
        description="Test how your designs appear to people with different types of color vision deficiency"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["color blindness", "accessibility", "a11y", "color vision", "design"]}
      >
        <div className="space-y-6">
          {/* Type Selector */}
          <div className="flex flex-wrap gap-2">
            {(Object.keys(colorBlindnessInfo) as ColorBlindnessType[]).map((type) => (
              <Button
                key={type}
                variant={selectedType === type ? "default" : "outline"}
                onClick={() => setSelectedType(type)}
                size="sm"
              >
                {colorBlindnessInfo[type].name}
              </Button>
            ))}
          </div>

          {/* Info Card */}
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-4 flex items-start gap-3">
              <Info className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <h3 className="font-semibold text-foreground">{colorBlindnessInfo[selectedType].name}</h3>
                <p className="text-sm text-muted-foreground">{colorBlindnessInfo[selectedType].description}</p>
                <p className="text-xs text-muted-foreground mt-1">Affects: {colorBlindnessInfo[selectedType].prevalence}</p>
              </div>
            </CardContent>
          </Card>

          {/* Color Picker Section */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Palette className="w-4 h-4" /> Color Simulation
            </h3>
            <div className="flex items-center gap-4">
              <div>
                <Label htmlFor="color" className="mb-2 block">Pick a Color</Label>
                <Input
                  id="color"
                  type="color"
                  value={inputColor}
                  onChange={(e) => setInputColor(e.target.value)}
                  className="w-20 h-12 p-1 cursor-pointer"
                />
              </div>
              <div>
                <Label className="mb-2 block">HEX Value</Label>
                <Input
                  value={inputColor}
                  onChange={(e) => setInputColor(e.target.value)}
                  className="w-28 font-mono"
                />
              </div>
            </div>

            {/* Color Comparison */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {(Object.keys(colorBlindnessInfo) as ColorBlindnessType[]).map((type) => {
                const simulatedColor = getSimulatedColor(type);
                return (
                  <Card key={type} className={type === selectedType ? "ring-2 ring-primary" : ""}>
                    <CardContent className="p-4 text-center">
                      <div
                        className="w-full h-16 rounded-lg mb-2"
                        style={{ backgroundColor: simulatedColor }}
                      />
                      <p className="text-xs font-medium truncate">{colorBlindnessInfo[type].name}</p>
                      <p className="text-xs text-muted-foreground font-mono">{simulatedColor}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Image Upload Section */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Eye className="w-4 h-4" /> Image Simulation
            </h3>
            
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="cursor-pointer">
                <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Click to upload an image</p>
                <p className="text-xs text-muted-foreground">PNG, JPG up to 5MB</p>
              </label>
            </div>

            {imageSrc && (
              <div className="grid md:grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <h4 className="text-sm font-medium mb-2 text-center">Original</h4>
                    <canvas ref={originalCanvasRef} className="max-w-full mx-auto rounded" />
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <h4 className="text-sm font-medium mb-2 text-center">{colorBlindnessInfo[selectedType].name}</h4>
                    <canvas ref={canvasRef} className="max-w-full mx-auto rounded" />
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          {/* Accessibility Tips */}
          <Card className="bg-muted/30">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3">💡 Design Tips for Accessibility</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Don't rely on color alone to convey information - use icons, patterns, or labels</li>
                <li>• Ensure sufficient contrast between text and background (WCAG AA: 4.5:1)</li>
                <li>• Avoid problematic color combinations: red/green, blue/yellow, green/brown</li>
                <li>• Test your designs with multiple types of color blindness simulators</li>
                <li>• Consider using colorblind-safe palettes like ColorBrewer</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default ColorBlindnessSimulator;
