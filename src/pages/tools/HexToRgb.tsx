import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const HexToRgb = () => {
  const [hex, setHex] = useState("#3498db");

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return null;
    return {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    };
  };

  const rgb = hexToRgb(hex);
  const rgbString = rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : "";
  const rgbaString = rgb ? `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 1)` : "";

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>HEX to RGB Converter | ToolBox Pro</title>
        <meta name="description" content="Convert HEX color codes to RGB values instantly. Free online HEX to RGB converter." />
      </Helmet>
      <ToolLayout
        title="HEX to RGB Converter"
        description="Convert HEX colors to RGB"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["hex", "rgb", "color", "convert"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="hex" className="mb-2 block">HEX Color</Label>
            <div className="flex gap-2">
              <Input
                type="color"
                value={hex}
                onChange={(e) => setHex(e.target.value)}
                className="w-16 h-10 p-1"
              />
              <Input
                id="hex"
                value={hex}
                onChange={(e) => setHex(e.target.value)}
                placeholder="#3498db"
              />
            </div>
          </div>

          <Card>
            <CardContent className="p-8" style={{ backgroundColor: hex }}>
              <div className="text-center text-white font-bold text-shadow">{hex}</div>
            </CardContent>
          </Card>

          {rgb && (
            <div className="space-y-3">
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
                  <div className="text-sm text-muted-foreground">RGBA</div>
                  <div className="font-mono">{rgbaString}</div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => handleCopy(rgbaString)}>
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                <div>
                  <div className="text-sm text-muted-foreground">Values</div>
                  <div className="font-mono">R: {rgb.r}, G: {rgb.g}, B: {rgb.b}</div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => handleCopy(`${rgb.r}, ${rgb.g}, ${rgb.b}`)}>
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default HexToRgb;
