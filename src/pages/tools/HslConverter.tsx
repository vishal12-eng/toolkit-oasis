import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

const HslConverter = () => {
  const [h, setH] = useState(200);
  const [s, setS] = useState(70);
  const [l, setL] = useState(55);

  const hslToRgb = (h: number, s: number, l: number) => {
    s /= 100;
    l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      return l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    };
    return {
      r: Math.round(f(0) * 255),
      g: Math.round(f(8) * 255),
      b: Math.round(f(4) * 255)
    };
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    return "#" + [r, g, b].map(x => x.toString(16).padStart(2, "0")).join("");
  };

  const rgb = hslToRgb(h, s, l);
  const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
  const hslString = `hsl(${h}, ${s}%, ${l}%)`;
  const rgbString = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>HSL Color Converter | ToolBox Pro</title>
        <meta name="description" content="Convert HSL colors to RGB and HEX formats. Free online HSL color converter." />
      </Helmet>
      <ToolLayout
        title="HSL Converter"
        description="Convert between HSL and other formats"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["hsl", "color", "convert", "hue"]}
      >
        <div className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label className="mb-2 block">Hue: {h}°</Label>
              <Slider
                value={[h]}
                onValueChange={([val]) => setH(val)}
                max={360}
                step={1}
              />
            </div>
            <div>
              <Label className="mb-2 block">Saturation: {s}%</Label>
              <Slider
                value={[s]}
                onValueChange={([val]) => setS(val)}
                max={100}
                step={1}
              />
            </div>
            <div>
              <Label className="mb-2 block">Lightness: {l}%</Label>
              <Slider
                value={[l]}
                onValueChange={([val]) => setL(val)}
                max={100}
                step={1}
              />
            </div>
          </div>

          <Card>
            <CardContent className="p-8" style={{ backgroundColor: hslString }}>
              <div className="text-center text-white font-bold text-shadow">{hslString}</div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
              <div>
                <div className="text-sm text-muted-foreground">HSL</div>
                <div className="font-mono">{hslString}</div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => handleCopy(hslString)}>
                <Copy className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
              <div>
                <div className="text-sm text-muted-foreground">RGB</div>
                <div className="font-mono">{rgbString}</div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => handleCopy(rgbString)}>
                <Copy className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
              <div>
                <div className="text-sm text-muted-foreground">HEX</div>
                <div className="font-mono">{hex.toUpperCase()}</div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => handleCopy(hex.toUpperCase())}>
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default HslConverter;
