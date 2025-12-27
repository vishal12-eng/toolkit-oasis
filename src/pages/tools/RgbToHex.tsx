import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

const RgbToHex = () => {
  const [r, setR] = useState(52);
  const [g, setG] = useState(152);
  const [b, setB] = useState(219);

  const rgbToHex = (r: number, g: number, b: number) => {
    return "#" + [r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    }).join("");
  };

  const hex = rgbToHex(r, g, b);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>RGB to HEX Converter | ToolBox Pro</title>
        <meta name="description" content="Convert RGB color values to HEX codes instantly. Free online RGB to HEX converter." />
      </Helmet>
      <ToolLayout
        title="RGB to HEX Converter"
        description="Convert RGB colors to HEX"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["rgb", "hex", "color", "convert"]}
      >
        <div className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label className="mb-2 block">Red: {r}</Label>
              <Slider
                value={[r]}
                onValueChange={([val]) => setR(val)}
                max={255}
                step={1}
                className="[&_[role=slider]]:bg-red-500"
              />
            </div>
            <div>
              <Label className="mb-2 block">Green: {g}</Label>
              <Slider
                value={[g]}
                onValueChange={([val]) => setG(val)}
                max={255}
                step={1}
                className="[&_[role=slider]]:bg-green-500"
              />
            </div>
            <div>
              <Label className="mb-2 block">Blue: {b}</Label>
              <Slider
                value={[b]}
                onValueChange={([val]) => setB(val)}
                max={255}
                step={1}
                className="[&_[role=slider]]:bg-blue-500"
              />
            </div>
          </div>

          <Card>
            <CardContent className="p-8" style={{ backgroundColor: hex }}>
              <div className="text-center text-white font-bold text-shadow">{hex.toUpperCase()}</div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
              <div>
                <div className="text-sm text-muted-foreground">HEX</div>
                <div className="font-mono">{hex.toUpperCase()}</div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => handleCopy(hex.toUpperCase())}>
                <Copy className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
              <div>
                <div className="text-sm text-muted-foreground">RGB</div>
                <div className="font-mono">rgb({r}, {g}, {b})</div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => handleCopy(`rgb(${r}, ${g}, ${b})`)}>
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default RgbToHex;
