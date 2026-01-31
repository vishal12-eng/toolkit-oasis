import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy, Palette } from "lucide-react";

const ColorWheelGenerator = () => {
  const [hue, setHue] = useState(0);
  const [saturation, setSaturation] = useState(70);
  const [lightness, setLightness] = useState(50);

  const hslToHex = (h: number, s: number, l: number): string => {
    l /= 100;
    const a = (s * Math.min(l, 1 - l)) / 100;
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, "0");
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  };

  const generateHarmony = (type: string) => {
    const colors: number[] = [];
    switch (type) {
      case "complementary":
        colors.push(hue, (hue + 180) % 360);
        break;
      case "triadic":
        colors.push(hue, (hue + 120) % 360, (hue + 240) % 360);
        break;
      case "analogous":
        colors.push((hue - 30 + 360) % 360, hue, (hue + 30) % 360);
        break;
      case "split-complementary":
        colors.push(hue, (hue + 150) % 360, (hue + 210) % 360);
        break;
      case "tetradic":
        colors.push(hue, (hue + 90) % 360, (hue + 180) % 360, (hue + 270) % 360);
        break;
      default:
        colors.push(hue);
    }
    return colors.map((h) => ({ hue: h, hex: hslToHex(h, saturation, lightness), hsl: `hsl(${h}, ${saturation}%, ${lightness}%)` }));
  };

  const harmonies = [
    { name: "Complementary", type: "complementary" },
    { name: "Triadic", type: "triadic" },
    { name: "Analogous", type: "analogous" },
    { name: "Split-Complementary", type: "split-complementary" },
    { name: "Tetradic", type: "tetradic" },
  ];

  const copyColor = (hex: string) => {
    navigator.clipboard.writeText(hex);
    toast.success(`Copied ${hex}`);
  };

  const mainColor = hslToHex(hue, saturation, lightness);

  return (
    <>
      <Helmet>
        <title>Color Wheel Generator - Create Color Harmonies | Toolnix</title>
        <meta name="description" content="Generate beautiful color harmonies using the color wheel. Create complementary, triadic, analogous, and tetradic color schemes for your designs." />
        <meta name="keywords" content="color wheel, color harmony, complementary colors, triadic colors, color scheme generator" />
      </Helmet>
      <ToolLayout
        title="Color Wheel Generator"
        description="Create beautiful color harmonies using the color wheel"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["color wheel", "harmony", "complementary", "triadic", "design"]}
      >
        <div className="space-y-8">
          {/* Main Color Picker */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div
                  className="w-32 h-32 rounded-2xl shadow-lg border-4 border-background"
                  style={{ backgroundColor: mainColor }}
                />
                <div className="flex-1 space-y-6 w-full">
                  <div>
                    <Label className="mb-2 block">Hue: {hue}°</Label>
                    <Slider value={[hue]} onValueChange={(v) => setHue(v[0])} max={360} step={1} className="w-full" />
                  </div>
                  <div>
                    <Label className="mb-2 block">Saturation: {saturation}%</Label>
                    <Slider value={[saturation]} onValueChange={(v) => setSaturation(v[0])} max={100} step={1} />
                  </div>
                  <div>
                    <Label className="mb-2 block">Lightness: {lightness}%</Label>
                    <Slider value={[lightness]} onValueChange={(v) => setLightness(v[0])} max={100} step={1} />
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-4">
                <code className="text-lg font-mono">{mainColor}</code>
                <Button variant="outline" size="sm" onClick={() => copyColor(mainColor)}>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Color Harmonies */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Palette className="h-5 w-5" />
              Color Harmonies
            </h3>
            {harmonies.map((harmony) => {
              const colors = generateHarmony(harmony.type);
              return (
                <Card key={harmony.type} className="border-border/50 bg-card/50">
                  <CardContent className="p-4">
                    <Label className="mb-3 block font-medium">{harmony.name}</Label>
                    <div className="flex flex-wrap gap-3">
                      {colors.map((color, i) => (
                        <button
                          key={i}
                          onClick={() => copyColor(color.hex)}
                          className="group flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-secondary/50 transition-colors"
                        >
                          <div
                            className="w-16 h-16 rounded-lg shadow-md border border-border/50 group-hover:scale-105 transition-transform"
                            style={{ backgroundColor: color.hex }}
                          />
                          <code className="text-xs text-muted-foreground">{color.hex}</code>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default ColorWheelGenerator;
