import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";

const ColorPalette = () => {
  const [baseColor, setBaseColor] = useState("#667eea");

  const hexToHsl = (hex: string): [number, number, number] => {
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

    return [h * 360, s * 100, l * 100];
  };

  const hslToHex = (h: number, s: number, l: number): string => {
    s /= 100;
    l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  };

  const palettes = useMemo(() => {
    const [h, s, l] = hexToHsl(baseColor);

    return {
      monochromatic: Array.from({ length: 5 }, (_, i) => 
        hslToHex(h, s, 20 + i * 15)
      ),
      complementary: [baseColor, hslToHex((h + 180) % 360, s, l)],
      analogous: [
        hslToHex((h - 30 + 360) % 360, s, l),
        baseColor,
        hslToHex((h + 30) % 360, s, l),
      ],
      triadic: [
        baseColor,
        hslToHex((h + 120) % 360, s, l),
        hslToHex((h + 240) % 360, s, l),
      ],
      splitComplementary: [
        baseColor,
        hslToHex((h + 150) % 360, s, l),
        hslToHex((h + 210) % 360, s, l),
      ],
    };
  }, [baseColor]);

  const handleCopy = (colors: string[]) => {
    navigator.clipboard.writeText(colors.join(", "));
    toast.success("Colors copied!");
  };

  const randomize = () => {
    setBaseColor('#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
  };

  return (
    <>
      <Helmet>
        <title>Color Palette Generator - Create Color Schemes | ToolBox Pro</title>
        <meta name="description" content="Generate color palettes from a base color. Create monochromatic, complementary, and triadic schemes." />
      </Helmet>
      <ToolLayout
        title="Color Palette Generator"
        description="Generate color palettes from a base color"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["palette", "colors", "scheme", "design"]}
      >
        <div className="space-y-6">
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <Label className="mb-2 block">Base Color</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  value={baseColor}
                  onChange={(e) => setBaseColor(e.target.value)}
                  className="w-16 h-10 p-1 cursor-pointer"
                />
                <Input
                  value={baseColor}
                  onChange={(e) => setBaseColor(e.target.value)}
                  className="font-mono"
                />
              </div>
            </div>
            <Button variant="secondary" onClick={randomize}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Random
            </Button>
          </div>

          {Object.entries(palettes).map(([name, colors]) => (
            <div key={name}>
              <div className="flex items-center justify-between mb-2">
                <Label className="capitalize">{name.replace(/([A-Z])/g, ' $1')}</Label>
                <Button variant="ghost" size="sm" onClick={() => handleCopy(colors)}>
                  <Copy className="w-4 h-4 mr-2" />Copy
                </Button>
              </div>
              <div className="flex rounded-xl overflow-hidden h-20">
                {colors.map((color, i) => (
                  <div
                    key={i}
                    className="flex-1 cursor-pointer flex items-end justify-center pb-2 transition-all hover:scale-105"
                    style={{ backgroundColor: color }}
                    onClick={() => {
                      navigator.clipboard.writeText(color);
                      toast.success(`${color} copied!`);
                    }}
                  >
                    <span className="text-xs font-mono bg-black/20 px-2 py-1 rounded text-white">
                      {color}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ToolLayout>
    </>
  );
};

export default ColorPalette;
