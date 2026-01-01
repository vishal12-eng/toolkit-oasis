import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RefreshCw } from "lucide-react";

const SpinWheel = () => {
  const [items, setItems] = useState("Option 1\nOption 2\nOption 3\nOption 4");
  const [result, setResult] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const spin = () => {
    const list = items.split('\n').filter(i => i.trim());
    if (list.length === 0) return;
    setIsSpinning(true);
    setResult(null);
    setTimeout(() => {
      setResult(list[Math.floor(Math.random() * list.length)]);
      setIsSpinning(false);
    }, 1500);
  };

  const list = items.split('\n').filter(i => i.trim());

  return (
    <>
      <Helmet><title>Spin the Wheel | Free Online Tools</title></Helmet>
      <ToolLayout title="Spin the Wheel" description="Random picker wheel for decisions" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <div><Label>Enter options (one per line)</Label><Textarea value={items} onChange={e => setItems(e.target.value)} className="min-h-[150px]" /></div>
          <div className="flex justify-center">
            <Button size="lg" onClick={spin} disabled={isSpinning || list.length === 0}><RefreshCw className={`h-5 w-5 mr-2 ${isSpinning ? "animate-spin" : ""}`} />Spin!</Button>
          </div>
          {result && (
            <Card className="border-primary"><CardContent className="p-8 text-center">
              <div className="text-sm text-muted-foreground mb-2">The winner is...</div>
              <div className="text-3xl font-bold">{result}</div>
            </CardContent></Card>
          )}
          <div className="text-sm text-muted-foreground text-center">{list.length} options available</div>
        </div>
      </ToolLayout>
    </>
  );
};
export default SpinWheel;
