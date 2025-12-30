import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RefreshCw, Copy } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const RandomTime = () => {
  const [times, setTimes] = useState<string[]>([]);
  const [is24h, setIs24h] = useState(false);

  const generate = () => {
    setTimes(Array.from({ length: 10 }, () => {
      const h = Math.floor(Math.random() * 24);
      const m = Math.floor(Math.random() * 60);
      const s = Math.floor(Math.random() * 60);
      if (is24h) {
        return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
      } else {
        const period = h >= 12 ? "PM" : "AM";
        const h12 = h % 12 || 12;
        return `${h12}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")} ${period}`;
      }
    }));
  };

  return (
    <>
      <Helmet><title>Random Time Generator</title></Helmet>
      <ToolLayout title="Random Time Generator" description="Generate random times" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <div className="flex gap-4 items-center">
            <Button onClick={generate}><RefreshCw className="h-4 w-4 mr-2" />Generate</Button>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={is24h} onChange={(e) => setIs24h(e.target.checked)} /> 24-hour format</label>
          </div>
          {times.length > 0 && (
            <Card><CardContent className="p-4">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {times.map((t, i) => (
                  <div key={i} className="bg-muted p-2 rounded font-mono text-center cursor-pointer hover:bg-muted/80" onClick={() => { navigator.clipboard.writeText(t); toast.success("Copied!"); }}>{t}</div>
                ))}
              </div>
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default RandomTime;
