import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const ColorShades = () => {
  const [baseColor, setBaseColor] = useState("#3498db");

  const hexToHsl = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return { h: 0, s: 0, l: 0 };
    
    let r = parseInt(result[1], 16) / 255;
    let g = parseInt(result[2], 16) / 255;
    let b = parseInt(result[3], 16) / 255;
    
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }
    
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  };

  const hslToHex = (h: number, s: number, l: number) => {
    s /= 100;
    l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, "0");
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  };

  const generateShades = () => {
    const { h, s } = hexToHsl(baseColor);
    const shades = [];
    for (let l = 95; l >= 5; l -= 10) {
      shades.push({
        hex: hslToHex(h, s, l),
        lightness: l
      });
    }
    return shades;
  };

  const shades = generateShades();

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Color Shades Generator | ToolBox Pro</title>
        <meta name="description" content="Generate shades and tints of any color. Free online color shades generator." />
      </Helmet>
      <ToolLayout
        title="Color Shades Generator"
        description="Generate shades of a color"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["shades", "tints", "color", "generate"]}
      >
        <div className="space-y-6">
          <div>
            <Label className="mb-2 block">Base Color</Label>
            <div className="flex gap-2">
              <Input
                type="color"
                value={baseColor}
                onChange={(e) => setBaseColor(e.target.value)}
                className="w-16 h-10 p-1"
              />
              <Input
                value={baseColor}
                onChange={(e) => setBaseColor(e.target.value)}
                placeholder="#3498db"
              />
            </div>
          </div>

          <div className="space-y-2">
            {shades.map((shade, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 rounded-lg"
                style={{ backgroundColor: shade.hex }}
              >
                <span className={shade.lightness > 50 ? "text-gray-900" : "text-white"}>
                  {shade.hex.toUpperCase()} ({shade.lightness}%)
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy(shade.hex)}
                  className={shade.lightness > 50 ? "text-gray-900 hover:bg-black/10" : "text-white hover:bg-white/10"}
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default ColorShades;
