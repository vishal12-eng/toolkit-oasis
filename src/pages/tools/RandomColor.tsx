import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";

const RandomColor = () => {
  const [colors, setColors] = useState<string[]>([]);

  const generateColor = (): string => {
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
  };

  const hexToRgb = (hex: string): string => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgb(${r}, ${g}, ${b})`;
  };

  const hexToHsl = (hex: string): string => {
    let r = parseInt(hex.slice(1, 3), 16) / 255;
    let g = parseInt(hex.slice(3, 5), 16) / 255;
    let b = parseInt(hex.slice(5, 7), 16) / 255;

    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }

    return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
  };

  const generate = (count: number = 1) => {
    setColors(Array.from({ length: count }, generateColor));
  };

  const handleCopy = (value: string) => {
    navigator.clipboard.writeText(value);
    toast.success("Copied!");
  };

  return (
    <>
      <Helmet>
        <title>Random Color Generator - Generate Random Colors | ToolBox Pro</title>
        <meta name="description" content="Generate random colors with HEX, RGB, and HSL values. Perfect for design inspiration." />
      </Helmet>
      <ToolLayout
        title="Random Color Generator"
        description="Generate random colors"
        category="Generators"
        categoryPath="/category/generators"
        keywords={["random", "color", "generate", "palette"]}
      >
        <div className="space-y-6">
          <div className="flex gap-2 flex-wrap">
            <Button onClick={() => generate(1)}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Single Color
            </Button>
            <Button onClick={() => generate(5)} variant="secondary">
              5 Colors
            </Button>
            <Button onClick={() => generate(10)} variant="secondary">
              10 Colors
            </Button>
          </div>

          {colors.length > 0 && (
            <div className="grid gap-4">
              {colors.map((color, i) => (
                <div key={i} className="rounded-xl overflow-hidden border border-border">
                  <div 
                    className="h-24 cursor-pointer"
                    style={{ backgroundColor: color }}
                    onClick={() => handleCopy(color)}
                    title="Click to copy HEX"
                  />
                  <div className="p-4 bg-secondary grid grid-cols-3 gap-2 text-sm">
                    <button
                      onClick={() => handleCopy(color)}
                      className="p-2 bg-background rounded hover:bg-background/80 transition-colors flex items-center justify-center gap-2"
                    >
                      <span className="font-mono">{color.toUpperCase()}</span>
                      <Copy className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => handleCopy(hexToRgb(color))}
                      className="p-2 bg-background rounded hover:bg-background/80 transition-colors flex items-center justify-center gap-2"
                    >
                      <span className="font-mono text-xs">{hexToRgb(color)}</span>
                      <Copy className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => handleCopy(hexToHsl(color))}
                      className="p-2 bg-background rounded hover:bg-background/80 transition-colors flex items-center justify-center gap-2"
                    >
                      <span className="font-mono text-xs">{hexToHsl(color)}</span>
                      <Copy className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default RandomColor;
