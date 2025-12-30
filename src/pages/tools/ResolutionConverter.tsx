import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const ResolutionConverter = () => {
  const [width, setWidth] = useState("1920");
  const [height, setHeight] = useState("1080");
  const [diagonal, setDiagonal] = useState("24");

  const w = parseFloat(width), h = parseFloat(height), d = parseFloat(diagonal);
  const pixels = !isNaN(w) && !isNaN(h) ? w * h : 0;
  const megapixels = (pixels / 1000000).toFixed(2);
  const ppi = !isNaN(w) && !isNaN(h) && !isNaN(d) && d > 0 ? Math.round(Math.sqrt(w*w + h*h) / d) : 0;

  const presets = [
    { name: "HD (720p)", w: 1280, h: 720 },
    { name: "Full HD (1080p)", w: 1920, h: 1080 },
    { name: "2K (1440p)", w: 2560, h: 1440 },
    { name: "4K (2160p)", w: 3840, h: 2160 },
    { name: "8K", w: 7680, h: 4320 },
  ];

  return (
    <>
      <Helmet><title>Screen Resolution Calculator</title></Helmet>
      <ToolLayout title="Screen Resolution Calculator" description="Calculate PPI and resolution details" category="Unit Converters" categoryPath="/category/converters">
        <div className="space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <div><Label>Width (px)</Label><Input type="number" value={width} onChange={(e) => setWidth(e.target.value)} /></div>
            <div><Label>Height (px)</Label><Input type="number" value={height} onChange={(e) => setHeight(e.target.value)} /></div>
            <div><Label>Diagonal (inches)</Label><Input type="number" value={diagonal} onChange={(e) => setDiagonal(e.target.value)} /></div>
          </div>
          
          <div className="grid sm:grid-cols-3 gap-4">
            <Card><CardContent className="p-4 text-center"><p className="text-muted-foreground">Total Pixels</p><p className="text-2xl font-bold">{pixels.toLocaleString()}</p></CardContent></Card>
            <Card><CardContent className="p-4 text-center"><p className="text-muted-foreground">Megapixels</p><p className="text-2xl font-bold">{megapixels} MP</p></CardContent></Card>
            <Card><CardContent className="p-4 text-center"><p className="text-muted-foreground">Pixels Per Inch</p><p className="text-2xl font-bold">{ppi} PPI</p></CardContent></Card>
          </div>

          <Card><CardContent className="p-4">
            <Label className="mb-2 block">Quick Presets</Label>
            <div className="flex flex-wrap gap-2">
              {presets.map(p => (
                <button key={p.name} className="px-3 py-1 bg-muted rounded hover:bg-muted/80" onClick={() => { setWidth(String(p.w)); setHeight(String(p.h)); }}>{p.name}</button>
              ))}
            </div>
          </CardContent></Card>
        </div>
      </ToolLayout>
    </>
  );
};
export default ResolutionConverter;
