import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";

const GradientGenerator = () => {
  const [color1, setColor1] = useState("#667eea");
  const [color2, setColor2] = useState("#764ba2");
  const [angle, setAngle] = useState([90]);
  const [type, setType] = useState("linear");

  const gradient = type === "linear"
    ? `linear-gradient(${angle[0]}deg, ${color1}, ${color2})`
    : `radial-gradient(circle, ${color1}, ${color2})`;

  const cssCode = `background: ${gradient};`;

  const randomize = () => {
    const randomColor = () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    setColor1(randomColor());
    setColor2(randomColor());
    setAngle([Math.floor(Math.random() * 360)]);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(cssCode);
    toast.success("CSS copied to clipboard!");
  };

  const presets = [
    { c1: "#667eea", c2: "#764ba2", name: "Purple" },
    { c1: "#f093fb", c2: "#f5576c", name: "Pink" },
    { c1: "#4facfe", c2: "#00f2fe", name: "Blue" },
    { c1: "#43e97b", c2: "#38f9d7", name: "Green" },
    { c1: "#fa709a", c2: "#fee140", name: "Sunset" },
    { c1: "#a8edea", c2: "#fed6e3", name: "Pastel" },
  ];

  return (
    <>
      <Helmet>
        <title>CSS Gradient Generator - Create Beautiful Gradients | ToolBox Pro</title>
        <meta name="description" content="Create beautiful CSS gradients with a visual editor. Generate linear and radial gradients." />
      </Helmet>
      <ToolLayout
        title="CSS Gradient Generator"
        description="Create beautiful CSS gradients"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["gradient", "css", "colors", "background"]}
      >
        <div className="space-y-6">
          <div 
            className="h-48 rounded-xl shadow-lg transition-all duration-300"
            style={{ background: gradient }}
          />

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label className="mb-2 block">Color 1</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  value={color1}
                  onChange={(e) => setColor1(e.target.value)}
                  className="w-16 h-10 p-1 cursor-pointer"
                />
                <Input
                  value={color1}
                  onChange={(e) => setColor1(e.target.value)}
                  className="font-mono"
                />
              </div>
            </div>
            <div>
              <Label className="mb-2 block">Color 2</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  value={color2}
                  onChange={(e) => setColor2(e.target.value)}
                  className="w-16 h-10 p-1 cursor-pointer"
                />
                <Input
                  value={color2}
                  onChange={(e) => setColor2(e.target.value)}
                  className="font-mono"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label className="mb-2 block">Type</Label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="linear">Linear</SelectItem>
                  <SelectItem value="radial">Radial</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {type === "linear" && (
              <div>
                <Label className="mb-2 block">Angle: {angle[0]}°</Label>
                <Slider
                  value={angle}
                  onValueChange={setAngle}
                  min={0}
                  max={360}
                  step={1}
                />
              </div>
            )}
          </div>

          <div className="flex gap-2 flex-wrap">
            {presets.map(p => (
              <button
                key={p.name}
                onClick={() => { setColor1(p.c1); setColor2(p.c2); }}
                className="w-10 h-10 rounded-lg shadow-md"
                style={{ background: `linear-gradient(135deg, ${p.c1}, ${p.c2})` }}
                title={p.name}
              />
            ))}
            <Button variant="secondary" size="icon" onClick={randomize}>
              <RefreshCw className="w-4 h-4" />
            </Button>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>CSS Code</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy}>
                <Copy className="w-4 h-4 mr-2" />Copy
              </Button>
            </div>
            <div className="p-4 bg-secondary rounded-lg font-mono text-sm">
              {cssCode}
            </div>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default GradientGenerator;
