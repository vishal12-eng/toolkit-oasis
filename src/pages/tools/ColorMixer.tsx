import { useState, useMemo } from "react";
import { Palette, Plus, Trash2, Copy, Check } from "lucide-react";
import { toast } from "sonner";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

interface ColorInput {
  id: string;
  color: string;
  weight: number;
}

const ColorMixer = () => {
  const [colors, setColors] = useState<ColorInput[]>([
    { id: "1", color: "#FF6B6B", weight: 50 },
    { id: "2", color: "#4ECDC4", weight: 50 },
  ]);
  const [copied, setCopied] = useState(false);

  const hexToRgb = (hex: string): [number, number, number] => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)]
      : [0, 0, 0];
  };

  const rgbToHex = (r: number, g: number, b: number): string => {
    return "#" + [r, g, b].map(x => {
      const hex = Math.round(Math.max(0, Math.min(255, x))).toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    }).join("");
  };

  const mixedColor = useMemo(() => {
    const totalWeight = colors.reduce((sum, c) => sum + c.weight, 0);
    if (totalWeight === 0) return "#000000";

    let r = 0, g = 0, b = 0;
    colors.forEach(({ color, weight }) => {
      const [cr, cg, cb] = hexToRgb(color);
      const normalizedWeight = weight / totalWeight;
      r += cr * normalizedWeight;
      g += cg * normalizedWeight;
      b += cb * normalizedWeight;
    });

    return rgbToHex(r, g, b);
  }, [colors]);

  const [mixedR, mixedG, mixedB] = hexToRgb(mixedColor);

  const addColor = () => {
    const randomColor = "#" + Math.floor(Math.random()*16777215).toString(16).padStart(6, "0");
    setColors([...colors, { id: Date.now().toString(), color: randomColor, weight: 50 }]);
  };

  const removeColor = (id: string) => {
    if (colors.length > 2) {
      setColors(colors.filter(c => c.id !== id));
    }
  };

  const updateColor = (id: string, updates: Partial<ColorInput>) => {
    setColors(colors.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(mixedColor.toUpperCase());
    setCopied(true);
    toast.success("Color copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const faqs = [
    { question: "How does color mixing work?", answer: "This tool uses weighted average mixing, similar to how paints blend. Each color's RGB values are averaged based on their weight percentages to produce the final mixed color." },
    { question: "What's the difference from additive mixing?", answer: "This tool uses subtractive-like mixing (averaging), which mimics pigment mixing. Additive mixing (like light) would make colors brighter, but averaging produces more realistic paint-like results." },
    { question: "Can I mix more than two colors?", answer: "Yes! You can add as many colors as you want using the Add Color button. Adjust each color's weight to control its influence on the final mix." },
  ];

  const howItWorks = [
    { step: 1, title: "Choose Colors", description: "Pick two or more colors using the color pickers or enter hex codes directly." },
    { step: 2, title: "Adjust Weights", description: "Use the sliders to control how much each color contributes to the mix." },
    { step: 3, title: "Copy Result", description: "See the mixed color in real-time and copy the hex code for use in your designs." },
  ];

  return (
    <ToolLayout
      title="Color Mixer"
      description="Mix multiple colors together with adjustable weights to create new colors for your designs"
      category="Image Tools"
      categoryPath="/category/image"
      keywords={["color mixer", "blend colors", "mix colors", "color blending", "color palette", "design tools"]}
      faqs={faqs}
      howItWorks={howItWorks}
    >
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Input Colors */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Input Colors</Label>
              <Button onClick={addColor} size="sm" variant="outline" className="gap-1">
                <Plus className="w-4 h-4" />
                Add Color
              </Button>
            </div>

            <div className="space-y-4">
              {colors.map((colorInput, index) => (
                <Card key={colorInput.id} className="bg-secondary/30">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-12 h-12 rounded-lg border border-border shadow-inner flex-shrink-0"
                        style={{ backgroundColor: colorInput.color }}
                      />
                      <div className="flex-1">
                        <Input
                          type="color"
                          value={colorInput.color}
                          onChange={(e) => updateColor(colorInput.id, { color: e.target.value })}
                          className="w-full h-10"
                        />
                      </div>
                      <Input
                        type="text"
                        value={colorInput.color.toUpperCase()}
                        onChange={(e) => updateColor(colorInput.id, { color: e.target.value })}
                        className="w-24 font-mono text-sm"
                      />
                      {colors.length > 2 && (
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => removeColor(colorInput.id)}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Weight</span>
                        <span className="font-medium">{colorInput.weight}%</span>
                      </div>
                      <Slider
                        value={[colorInput.weight]}
                        onValueChange={([v]) => updateColor(colorInput.id, { weight: v })}
                        min={0}
                        max={100}
                        step={1}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Result */}
          <div className="space-y-4">
            <Label>Mixed Result</Label>
            
            <Card className="bg-secondary/30">
              <CardContent className="p-6">
                <div
                  className="w-full aspect-square rounded-xl border border-border shadow-lg mb-4"
                  style={{ backgroundColor: mixedColor }}
                />
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">HEX</span>
                    <div className="flex items-center gap-2">
                      <code className="font-mono font-medium">{mixedColor.toUpperCase()}</code>
                      <Button size="icon" variant="ghost" onClick={copyToClipboard}>
                        {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">RGB</span>
                    <code className="font-mono text-sm">rgb({mixedR}, {mixedG}, {mixedB})</code>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">CSS</span>
                    <code className="font-mono text-sm">{mixedColor}</code>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Color Preview Strip */}
            <Card className="bg-secondary/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Color Contribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex h-8 rounded-lg overflow-hidden">
                  {colors.map((c) => {
                    const totalWeight = colors.reduce((sum, col) => sum + col.weight, 0);
                    const widthPercent = totalWeight > 0 ? (c.weight / totalWeight) * 100 : 0;
                    return (
                      <div
                        key={c.id}
                        style={{
                          backgroundColor: c.color,
                          width: `${widthPercent}%`,
                        }}
                        className="transition-all duration-300"
                      />
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

export default ColorMixer;
