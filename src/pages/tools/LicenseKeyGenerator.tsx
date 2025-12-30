import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const LicenseKeyGenerator = () => {
  const [keys, setKeys] = useState<string[]>([]);
  const [segments, setSegments] = useState(4);
  const [segmentLength, setSegmentLength] = useState(4);

  const generate = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    setKeys(Array.from({ length: 5 }, () => {
      return Array.from({ length: segments }, () => {
        let seg = "";
        for (let i = 0; i < segmentLength; i++) seg += chars[Math.floor(Math.random() * chars.length)];
        return seg;
      }).join("-");
    }));
  };

  return (
    <>
      <Helmet><title>License Key Generator</title></Helmet>
      <ToolLayout title="License Key Generator" description="Generate software license keys" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><Label>Segments</Label><Input type="number" min={2} max={8} value={segments} onChange={(e) => setSegments(parseInt(e.target.value) || 4)} /></div>
            <div><Label>Segment Length</Label><Input type="number" min={3} max={6} value={segmentLength} onChange={(e) => setSegmentLength(parseInt(e.target.value) || 4)} /></div>
          </div>
          <Button onClick={generate}><RefreshCw className="h-4 w-4 mr-2" />Generate Keys</Button>
          {keys.length > 0 && (
            <Card><CardContent className="p-4 space-y-2">
              {keys.map((key, i) => (
                <div key={i} className="flex items-center justify-between bg-muted p-2 rounded font-mono cursor-pointer" onClick={() => { navigator.clipboard.writeText(key); toast.success("Copied!"); }}>
                  <span>{key}</span><Copy className="h-4 w-4" />
                </div>
              ))}
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default LicenseKeyGenerator;
