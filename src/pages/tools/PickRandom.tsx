import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Sparkles } from "lucide-react";

const PickRandom = () => {
  const [input, setInput] = useState("Apple\nBanana\nCherry\nDate\nElderberry");
  const [count, setCount] = useState(1);
  const [result, setResult] = useState<string[]>([]);

  const pick = () => {
    const items = input.split('\n').filter(i => i.trim());
    const shuffled = [...items].sort(() => Math.random() - 0.5);
    setResult(shuffled.slice(0, Math.min(count, items.length)));
  };

  return (
    <>
      <Helmet><title>Random Picker | Free Online Tools</title></Helmet>
      <ToolLayout title="Random Picker" description="Pick random items from a list" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <div><Label>Enter items (one per line)</Label><Textarea value={input} onChange={e => setInput(e.target.value)} className="min-h-[150px]" /></div>
          <div className="flex gap-4 items-end">
            <div><Label>Number to pick</Label><Input type="number" min={1} value={count} onChange={e => setCount(+e.target.value)} className="w-24" /></div>
            <Button onClick={pick}><Sparkles className="h-4 w-4 mr-2" />Pick Random</Button>
          </div>
          {result.length > 0 && (
            <Card className="border-primary"><CardContent className="p-4">
              <h3 className="font-semibold mb-2">Selected:</h3>
              <div className="flex flex-wrap gap-2">{result.map((item, i) => <span key={i} className="bg-primary text-primary-foreground px-4 py-2 rounded-full font-medium">{item}</span>)}</div>
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default PickRandom;
