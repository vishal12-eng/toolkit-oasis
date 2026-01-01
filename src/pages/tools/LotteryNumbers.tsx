import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Ticket } from "lucide-react";

const LotteryNumbers = () => {
  const [count, setCount] = useState(6);
  const [max, setMax] = useState(49);
  const [numbers, setNumbers] = useState<number[]>([]);

  const generate = () => {
    const pool = Array.from({ length: max }, (_, i) => i + 1);
    const selected: number[] = [];
    for (let i = 0; i < count && pool.length > 0; i++) {
      const idx = Math.floor(Math.random() * pool.length);
      selected.push(pool.splice(idx, 1)[0]);
    }
    setNumbers(selected.sort((a, b) => a - b));
  };

  return (
    <>
      <Helmet><title>Lottery Number Generator | Free Online Tools</title></Helmet>
      <ToolLayout title="Lottery Number Generator" description="Generate random lottery numbers" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div><Label>How many numbers</Label><Input type="number" min={1} max={20} value={count} onChange={e => setCount(+e.target.value)} /></div>
            <div><Label>Maximum number</Label><Input type="number" min={count} value={max} onChange={e => setMax(+e.target.value)} /></div>
          </div>
          <Button size="lg" onClick={generate}><Ticket className="h-5 w-5 mr-2" />Generate Numbers</Button>
          {numbers.length > 0 && (
            <Card><CardContent className="p-6">
              <div className="flex flex-wrap gap-4 justify-center">{numbers.map(n => (
                <div key={n} className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold">{n}</div>
              ))}</div>
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default LotteryNumbers;
