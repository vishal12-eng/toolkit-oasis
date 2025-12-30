import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const AspectRatioCalculator = () => {
  const [w1, setW1] = useState("1920");
  const [h1, setH1] = useState("1080");
  const [w2, setW2] = useState("");
  const [h2, setH2] = useState("");

  const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
  const width = parseInt(w1), height = parseInt(h1);
  const g = !isNaN(width) && !isNaN(height) && width > 0 && height > 0 ? gcd(width, height) : 1;
  const ratio = `${width / g}:${height / g}`;

  const calcHeight = () => { const w = parseFloat(w2); if (!isNaN(w) && !isNaN(width) && !isNaN(height)) return Math.round(w * height / width); return null; };
  const calcWidth = () => { const h = parseFloat(h2); if (!isNaN(h) && !isNaN(width) && !isNaN(height)) return Math.round(h * width / height); return null; };

  return (
    <>
      <Helmet><title>Aspect Ratio Calculator</title></Helmet>
      <ToolLayout title="Aspect Ratio Calculator" description="Calculate and convert aspect ratios" category="Unit Converters" categoryPath="/category/converters">
        <div className="space-y-6">
          <Card><CardContent className="p-4">
            <Label className="mb-2 block">Original Dimensions</Label>
            <div className="grid grid-cols-2 gap-4">
              <div><Label>Width</Label><Input type="number" value={w1} onChange={(e) => setW1(e.target.value)} /></div>
              <div><Label>Height</Label><Input type="number" value={h1} onChange={(e) => setH1(e.target.value)} /></div>
            </div>
            <p className="mt-4 text-center text-xl font-bold">Aspect Ratio: {ratio}</p>
          </CardContent></Card>
          
          <Card><CardContent className="p-4">
            <Label className="mb-2 block">Scale by Width</Label>
            <div className="flex gap-4 items-end">
              <div className="flex-1"><Label>New Width</Label><Input type="number" value={w2} onChange={(e) => setW2(e.target.value)} /></div>
              <p className="pb-2">→ Height: <strong>{calcHeight() || "?"}</strong></p>
            </div>
          </CardContent></Card>
          
          <Card><CardContent className="p-4">
            <Label className="mb-2 block">Scale by Height</Label>
            <div className="flex gap-4 items-end">
              <div className="flex-1"><Label>New Height</Label><Input type="number" value={h2} onChange={(e) => setH2(e.target.value)} /></div>
              <p className="pb-2">→ Width: <strong>{calcWidth() || "?"}</strong></p>
            </div>
          </CardContent></Card>
        </div>
      </ToolLayout>
    </>
  );
};
export default AspectRatioCalculator;
