import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Copy, Layers } from "lucide-react";

const CssBoxShadow = () => {
  const [horizontal, setHorizontal] = useState(10);
  const [vertical, setVertical] = useState(10);
  const [blur, setBlur] = useState(20);
  const [spread, setSpread] = useState(0);
  const [color, setColor] = useState("#000000");
  const [opacity, setOpacity] = useState(25);
  const [inset, setInset] = useState(false);

  const hexToRgba = (hex: string, alpha: number): string => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha / 100})`;
  };

  const shadowValue = `${inset ? "inset " : ""}${horizontal}px ${vertical}px ${blur}px ${spread}px ${hexToRgba(color, opacity)}`;

  const cssCode = `box-shadow: ${shadowValue};`;

  const copyCode = () => {
    navigator.clipboard.writeText(cssCode);
    toast.success("CSS copied to clipboard!");
  };

  const presets = [
    { name: "Soft", h: 0, v: 4, b: 15, s: 0, o: 15 },
    { name: "Medium", h: 0, v: 10, b: 25, s: 0, o: 20 },
    { name: "Hard", h: 5, v: 5, b: 0, s: 0, o: 30 },
    { name: "Glow", h: 0, v: 0, b: 30, s: 5, o: 40 },
    { name: "Float", h: 0, v: 20, b: 40, s: -5, o: 25 },
    { name: "Inset", h: 0, v: 4, b: 8, s: 0, o: 20, inset: true },
  ];

  const applyPreset = (preset: typeof presets[0]) => {
    setHorizontal(preset.h);
    setVertical(preset.v);
    setBlur(preset.b);
    setSpread(preset.s);
    setOpacity(preset.o);
    setInset(preset.inset || false);
  };

  return (
    <>
      <Helmet>
        <title>CSS Box Shadow Generator - Create Shadows Visually | Toolnix</title>
        <meta name="description" content="Generate CSS box-shadow code visually. Adjust blur, spread, offset, and color to create beautiful shadows for your web designs." />
        <meta name="keywords" content="box shadow generator, css shadow, drop shadow, css generator, web design" />
      </Helmet>
      <ToolLayout
        title="CSS Box Shadow Generator"
        description="Create beautiful CSS box shadows visually"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["box shadow", "css", "shadow", "generator", "design"]}
      >
        <div className="space-y-6">
          {/* Preview */}
          <Card className="border-border/50">
            <CardContent className="p-8 flex items-center justify-center min-h-[200px] bg-gradient-to-br from-secondary/30 to-secondary/60">
              <div
                className="w-48 h-32 bg-card rounded-xl flex items-center justify-center"
                style={{ boxShadow: shadowValue }}
              >
                <Layers className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          {/* Presets */}
          <div>
            <Label className="mb-3 block">Quick Presets</Label>
            <div className="flex flex-wrap gap-2">
              {presets.map((preset) => (
                <Button
                  key={preset.name}
                  variant="outline"
                  size="sm"
                  onClick={() => applyPreset(preset)}
                >
                  {preset.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Controls */}
          <Card className="border-border/50 bg-card/50">
            <CardContent className="p-6 space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <Label className="mb-2 block">Horizontal Offset: {horizontal}px</Label>
                  <Slider value={[horizontal]} onValueChange={(v) => setHorizontal(v[0])} min={-50} max={50} />
                </div>
                <div>
                  <Label className="mb-2 block">Vertical Offset: {vertical}px</Label>
                  <Slider value={[vertical]} onValueChange={(v) => setVertical(v[0])} min={-50} max={50} />
                </div>
                <div>
                  <Label className="mb-2 block">Blur Radius: {blur}px</Label>
                  <Slider value={[blur]} onValueChange={(v) => setBlur(v[0])} min={0} max={100} />
                </div>
                <div>
                  <Label className="mb-2 block">Spread Radius: {spread}px</Label>
                  <Slider value={[spread]} onValueChange={(v) => setSpread(v[0])} min={-50} max={50} />
                </div>
                <div>
                  <Label className="mb-2 block">Opacity: {opacity}%</Label>
                  <Slider value={[opacity]} onValueChange={(v) => setOpacity(v[0])} min={0} max={100} />
                </div>
                <div>
                  <Label className="mb-2 block">Shadow Color</Label>
                  <div className="flex gap-2">
                    <Input
                      type="color"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="w-12 h-10 p-1 cursor-pointer"
                    />
                    <Input
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="flex-1 font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Switch id="inset" checked={inset} onCheckedChange={setInset} />
                <Label htmlFor="inset">Inset Shadow</Label>
              </div>
            </CardContent>
          </Card>

          {/* Output */}
          <Card className="border-primary/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <Label>CSS Code</Label>
                <Button variant="ghost" size="sm" onClick={copyCode}>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
              </div>
              <code className="block bg-secondary/50 p-4 rounded-lg font-mono text-sm break-all">
                {cssCode}
              </code>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default CssBoxShadow;
