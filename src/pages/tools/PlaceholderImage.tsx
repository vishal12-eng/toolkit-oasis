import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy, Download } from "lucide-react";

const PlaceholderImage = () => {
  const [width, setWidth] = useState(400);
  const [height, setHeight] = useState(300);
  const [bgColor, setBgColor] = useState("#cccccc");
  const [textColor, setTextColor] = useState("#333333");
  const [text, setText] = useState("");

  const displayText = text || `${width}x${height}`;
  const svgUrl = `data:image/svg+xml,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <rect width="100%" height="100%" fill="${bgColor}"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="${textColor}" font-family="Arial, sans-serif" font-size="${Math.min(width, height) / 8}">
        ${displayText}
      </text>
    </svg>
  `)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(svgUrl);
    toast.success("URL copied to clipboard!");
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = svgUrl;
    link.download = `placeholder-${width}x${height}.svg`;
    link.click();
    toast.success("Image downloaded!");
  };

  return (
    <>
      <Helmet>
        <title>Placeholder Image Generator | ToolBox Pro</title>
        <meta name="description" content="Generate placeholder images for web development. Free online placeholder image generator." />
      </Helmet>
      <ToolLayout
        title="Placeholder Image Generator"
        description="Generate placeholder images"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["placeholder", "image", "dummy", "generate"]}
      >
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="width" className="mb-2 block">Width (px)</Label>
              <Input
                id="width"
                type="number"
                value={width}
                onChange={(e) => setWidth(Number(e.target.value))}
                min={1}
                max={2000}
              />
            </div>
            <div>
              <Label htmlFor="height" className="mb-2 block">Height (px)</Label>
              <Input
                id="height"
                type="number"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                min={1}
                max={2000}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label className="mb-2 block">Background Color</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-16 h-10 p-1"
                />
                <Input
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                />
              </div>
            </div>
            <div>
              <Label className="mb-2 block">Text Color</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value)}
                  className="w-16 h-10 p-1"
                />
                <Input
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor="text" className="mb-2 block">Custom Text (optional)</Label>
            <Input
              id="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={`${width}x${height}`}
            />
          </div>

          <div className="flex justify-center p-4 bg-secondary rounded-lg">
            <img src={svgUrl} alt="Placeholder preview" className="max-w-full" style={{ maxHeight: 300 }} />
          </div>

          <div className="flex gap-2">
            <Button onClick={handleCopy} className="flex-1">
              <Copy className="w-4 h-4 mr-2" />
              Copy URL
            </Button>
            <Button onClick={handleDownload} variant="secondary" className="flex-1">
              <Download className="w-4 h-4 mr-2" />
              Download SVG
            </Button>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default PlaceholderImage;
