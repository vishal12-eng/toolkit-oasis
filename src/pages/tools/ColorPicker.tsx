import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Helmet } from "react-helmet-async";
import { toast } from "sonner";
import { Copy, Check, Pipette } from "lucide-react";

const ColorPicker = () => {
  const [color, setColor] = useState("#00d4ff");
  const [copied, setCopied] = useState("");

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255; g /= 255; b /= 255;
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

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
  };

  const rgb = hexToRgb(color);
  const hsl = rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : null;

  const colorFormats = [
    { label: "HEX", value: color.toUpperCase() },
    { label: "RGB", value: rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : "" },
    { label: "RGBA", value: rgb ? `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 1)` : "" },
    { label: "HSL", value: hsl ? `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` : "" },
    { label: "CSS Variable", value: hsl ? `${hsl.h} ${hsl.s}% ${hsl.l}%` : "" }
  ];

  const handleCopy = async (value: string, label: string) => {
    await navigator.clipboard.writeText(value);
    setCopied(label);
    toast.success(`${label} copied!`);
    setTimeout(() => setCopied(""), 2000);
  };

  return (
    <>
      <Helmet>
        <title>Color Picker - HEX, RGB, HSL Converter | ToolHub</title>
        <meta name="description" content="Free online color picker tool. Pick any color and convert between HEX, RGB, HSL formats. Copy color codes instantly." />
        <meta name="keywords" content="color picker, hex to rgb, rgb to hex, color converter, hsl converter" />
      </Helmet>
      <ToolLayout
        title="Color Picker"
        description="Pick colors and convert between formats"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["color picker", "hex", "rgb", "hsl"]}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Color Picker */}
          <div className="space-y-6">
            <div 
              className="w-full aspect-square rounded-2xl shadow-lg transition-colors"
              style={{ backgroundColor: color }}
            />
            
            <div className="flex gap-4">
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-16 h-12 rounded-lg cursor-pointer"
              />
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="input-field flex-1 font-mono uppercase"
                placeholder="#000000"
              />
            </div>
          </div>

          {/* Color Formats */}
          <div className="space-y-4">
            <h3 className="font-semibold mb-4">Color Formats</h3>
            {colorFormats.map(format => (
              <div key={format.label} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
                <span className="text-sm font-medium w-24">{format.label}</span>
                <code className="flex-1 font-mono text-sm">{format.value}</code>
                <button
                  onClick={() => handleCopy(format.value, format.label)}
                  className="p-2 rounded hover:bg-card transition-colors"
                >
                  {copied === format.label ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
              </div>
            ))}

            {/* Color Values */}
            <div className="mt-6 pt-6 border-t border-border">
              <h3 className="font-semibold mb-4">Color Values</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                {rgb && (
                  <>
                    <div className="p-3 bg-secondary/50 rounded-lg">
                      <div className="text-2xl font-bold text-red-400">{rgb.r}</div>
                      <div className="text-xs text-muted-foreground">Red</div>
                    </div>
                    <div className="p-3 bg-secondary/50 rounded-lg">
                      <div className="text-2xl font-bold text-green-400">{rgb.g}</div>
                      <div className="text-xs text-muted-foreground">Green</div>
                    </div>
                    <div className="p-3 bg-secondary/50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-400">{rgb.b}</div>
                      <div className="text-xs text-muted-foreground">Blue</div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default ColorPicker;
