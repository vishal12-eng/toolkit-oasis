import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Shuffle, Copy } from "lucide-react";

const ShuffleList = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<string[]>([]);

  const shuffle = () => {
    const items = input.split('\n').filter(i => i.trim());
    const shuffled = [...items].sort(() => Math.random() - 0.5);
    setResult(shuffled);
  };

  const copy = () => {
    navigator.clipboard.writeText(result.join('\n'));
    toast.success("Copied!");
  };

  return (
    <>
      <Helmet><title>List Shuffler | Free Online Tools</title></Helmet>
      <ToolLayout title="List Shuffler" description="Randomly shuffle a list of items" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <div><Label>Enter items (one per line)</Label><Textarea value={input} onChange={e => setInput(e.target.value)} placeholder="Item 1\nItem 2\nItem 3" className="min-h-[150px]" /></div>
          <Button onClick={shuffle}><Shuffle className="h-4 w-4 mr-2" />Shuffle</Button>
          {result.length > 0 && (
            <Card><CardContent className="p-4">
              <div className="flex justify-between items-center mb-2"><Label>Shuffled Result</Label><Button variant="outline" size="sm" onClick={copy}><Copy className="h-4 w-4 mr-2" />Copy</Button></div>
              <div className="space-y-1">{result.map((item, i) => <div key={i} className="bg-muted px-3 py-2 rounded"><span className="text-muted-foreground mr-2">{i + 1}.</span>{item}</div>)}</div>
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default ShuffleList;
