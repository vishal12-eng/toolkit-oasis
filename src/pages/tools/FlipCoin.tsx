import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RefreshCw } from "lucide-react";

const FlipCoin = () => {
  const [result, setResult] = useState<"heads" | "tails" | null>(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [stats, setStats] = useState({ heads: 0, tails: 0 });

  const flip = () => {
    setIsFlipping(true);
    setTimeout(() => {
      const r = Math.random() < 0.5 ? "heads" : "tails";
      setResult(r);
      setStats(prev => ({ ...prev, [r]: prev[r] + 1 }));
      setIsFlipping(false);
    }, 500);
  };

  return (
    <>
      <Helmet><title>Flip a Coin | Free Online Tools</title></Helmet>
      <ToolLayout title="Flip a Coin" description="Randomly flip heads or tails" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <Card><CardContent className="p-8 text-center">
            <div className={`text-8xl mb-4 ${isFlipping ? "animate-spin" : ""}`}>{result === "heads" ? "👑" : result === "tails" ? "🔢" : "🪙"}</div>
            <div className="text-3xl font-bold capitalize">{result || "Ready to flip"}</div>
          </CardContent></Card>
          <div className="flex justify-center">
            <Button size="lg" onClick={flip} disabled={isFlipping}><RefreshCw className={`h-5 w-5 mr-2 ${isFlipping ? "animate-spin" : ""}`} />Flip Coin</Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Card><CardContent className="p-4 text-center"><div className="text-3xl font-bold">{stats.heads}</div><div className="text-muted-foreground">Heads</div></CardContent></Card>
            <Card><CardContent className="p-4 text-center"><div className="text-3xl font-bold">{stats.tails}</div><div className="text-muted-foreground">Tails</div></CardContent></Card>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};
export default FlipCoin;
