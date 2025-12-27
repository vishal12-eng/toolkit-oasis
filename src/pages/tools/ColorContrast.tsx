import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const ColorContrast = () => {
  const [foreground, setForeground] = useState("#ffffff");
  const [background, setBackground] = useState("#000000");

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
  };

  const getLuminance = (r: number, g: number, b: number) => {
    const [rs, gs, bs] = [r, g, b].map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  };

  const getContrastRatio = () => {
    const fg = hexToRgb(foreground);
    const bg = hexToRgb(background);
    const l1 = getLuminance(fg.r, fg.g, fg.b);
    const l2 = getLuminance(bg.r, bg.g, bg.b);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return ((lighter + 0.05) / (darker + 0.05)).toFixed(2);
  };

  const ratio = parseFloat(getContrastRatio());
  const passesAA = ratio >= 4.5;
  const passesAAA = ratio >= 7;
  const passesAALarge = ratio >= 3;

  return (
    <>
      <Helmet>
        <title>Color Contrast Checker - WCAG Accessibility | ToolBox Pro</title>
        <meta name="description" content="Check color contrast for WCAG accessibility compliance. Free online color contrast checker." />
      </Helmet>
      <ToolLayout
        title="Color Contrast Checker"
        description="Check color contrast for accessibility"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["contrast", "accessibility", "wcag", "color"]}
      >
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="foreground" className="mb-2 block">Foreground Color</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  value={foreground}
                  onChange={(e) => setForeground(e.target.value)}
                  className="w-16 h-10 p-1"
                />
                <Input
                  value={foreground}
                  onChange={(e) => setForeground(e.target.value)}
                  placeholder="#ffffff"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="background" className="mb-2 block">Background Color</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  value={background}
                  onChange={(e) => setBackground(e.target.value)}
                  className="w-16 h-10 p-1"
                />
                <Input
                  value={background}
                  onChange={(e) => setBackground(e.target.value)}
                  placeholder="#000000"
                />
              </div>
            </div>
          </div>

          <Card>
            <CardContent className="p-6" style={{ backgroundColor: background }}>
              <p className="text-2xl font-bold" style={{ color: foreground }}>
                Sample Text Preview
              </p>
              <p className="mt-2" style={{ color: foreground }}>
                This is how your text will look with these colors.
              </p>
            </CardContent>
          </Card>

          <div className="text-center">
            <div className="text-5xl font-bold text-primary">{getContrastRatio()}:1</div>
            <div className="text-muted-foreground">Contrast Ratio</div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className={`text-xl font-bold ${passesAALarge ? "text-green-500" : "text-red-500"}`}>
                  {passesAALarge ? "PASS" : "FAIL"}
                </div>
                <div className="text-sm text-muted-foreground">AA Large Text (3:1)</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className={`text-xl font-bold ${passesAA ? "text-green-500" : "text-red-500"}`}>
                  {passesAA ? "PASS" : "FAIL"}
                </div>
                <div className="text-sm text-muted-foreground">AA Normal Text (4.5:1)</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className={`text-xl font-bold ${passesAAA ? "text-green-500" : "text-red-500"}`}>
                  {passesAAA ? "PASS" : "FAIL"}
                </div>
                <div className="text-sm text-muted-foreground">AAA (7:1)</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default ColorContrast;
