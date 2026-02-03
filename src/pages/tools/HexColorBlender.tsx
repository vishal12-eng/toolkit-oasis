import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Copy, Blend } from "lucide-react";
import { toast } from "sonner";

const HexColorBlender = () => {
  const [color1, setColor1] = useState("#3B82F6");
  const [color2, setColor2] = useState("#EF4444");
  const [steps, setSteps] = useState(5);
  const [blendedColors, setBlendedColors] = useState<string[]>([]);

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16)
        }
      : { r: 0, g: 0, b: 0 };
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    return "#" + [r, g, b]
      .map(x => {
        const hex = Math.round(x).toString(16);
        return hex.length === 1 ? "0" + hex : hex;
      })
      .join("")
      .toUpperCase();
  };

  const blendColors = () => {
    const rgb1 = hexToRgb(color1);
    const rgb2 = hexToRgb(color2);
    const colors: string[] = [];

    for (let i = 0; i <= steps + 1; i++) {
      const ratio = i / (steps + 1);
      const r = rgb1.r + (rgb2.r - rgb1.r) * ratio;
      const g = rgb1.g + (rgb2.g - rgb1.g) * ratio;
      const b = rgb1.b + (rgb2.b - rgb1.b) * ratio;
      colors.push(rgbToHex(r, g, b));
    }

    setBlendedColors(colors);
    toast.success(`Generated ${colors.length} blended colors!`);
  };

  const copyColor = (color: string) => {
    navigator.clipboard.writeText(color);
    toast.success(`Copied ${color}`);
  };

  const copyAllColors = () => {
    navigator.clipboard.writeText(blendedColors.join(", "));
    toast.success("Copied all colors!");
  };

  const faqItems = [
    {
      question: "What is color blending?",
      answer: "Color blending creates smooth transitions between two colors by calculating intermediate colors at equal intervals. This is useful for creating gradients, color palettes, and design systems."
    },
    {
      question: "How many blend steps should I use?",
      answer: "For subtle gradients, 3-5 steps work well. For smoother transitions or larger color palettes, try 7-10 steps. The more steps, the smoother the transition between colors."
    },
    {
      question: "Can I use these colors for CSS gradients?",
      answer: "Yes! You can use the blended colors as color stops in CSS gradients, or use the start and end colors for a simple two-color gradient."
    }
  ];

  const howItWorks = [
    { step: 1, title: "Choose colors", description: "Select your starting and ending colors" },
    { step: 2, title: "Set steps", description: "Choose how many intermediate colors to generate" },
    { step: 3, title: "Blend", description: "Generate your smooth color transition" },
    { step: 4, title: "Copy & use", description: "Click any color to copy its hex code" }
  ];

  return (
    <ToolLayout
      title="Hex Color Blender"
      description="Blend two colors together and generate smooth color transitions"
      category="image"
      categoryPath="/category/image"
      keywords={["color blend", "gradient colors", "color mixer", "hex colors", "color palette"]}
      faqs={faqItems}
      howItWorks={howItWorks}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="color1">Start Color</Label>
            <div className="flex gap-2 mt-2">
              <Input
                type="color"
                value={color1}
                onChange={(e) => setColor1(e.target.value)}
                className="w-16 h-10 p-1 cursor-pointer"
              />
              <Input
                id="color1"
                value={color1}
                onChange={(e) => setColor1(e.target.value)}
                className="flex-1 bg-background/50 border-border/50 font-mono"
                placeholder="#3B82F6"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="color2">End Color</Label>
            <div className="flex gap-2 mt-2">
              <Input
                type="color"
                value={color2}
                onChange={(e) => setColor2(e.target.value)}
                className="w-16 h-10 p-1 cursor-pointer"
              />
              <Input
                id="color2"
                value={color2}
                onChange={(e) => setColor2(e.target.value)}
                className="flex-1 bg-background/50 border-border/50 font-mono"
                placeholder="#EF4444"
              />
            </div>
          </div>
        </div>

        <div>
          <Label>Blend Steps: {steps}</Label>
          <Slider
            value={[steps]}
            onValueChange={(v) => setSteps(v[0])}
            min={1}
            max={15}
            step={1}
            className="mt-2"
          />
        </div>

        <Button onClick={blendColors} className="w-full">
          <Blend className="mr-2 h-4 w-4" />
          Blend Colors
        </Button>

        {blendedColors.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Blended Colors ({blendedColors.length})</Label>
              <Button variant="outline" size="sm" onClick={copyAllColors}>
                <Copy className="mr-2 h-4 w-4" />
                Copy All
              </Button>
            </div>

            <div className="h-16 rounded-lg overflow-hidden flex">
              {blendedColors.map((color, index) => (
                <div
                  key={index}
                  className="flex-1 cursor-pointer transition-transform hover:scale-y-110"
                  style={{ backgroundColor: color }}
                  onClick={() => copyColor(color)}
                  title={color}
                />
              ))}
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-2">
              {blendedColors.map((color, index) => (
                <button
                  key={index}
                  className="p-3 rounded-lg border border-border/50 hover:border-primary/50 transition-colors text-center"
                  onClick={() => copyColor(color)}
                >
                  <div
                    className="w-full h-8 rounded mb-2"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-xs font-mono">{color}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default HexColorBlender;
