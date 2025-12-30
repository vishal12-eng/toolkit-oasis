import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";

const words = ["apple","book","cloud","dream","echo","forest","garden","harbor","island","jungle","knight","lamp","moon","night","ocean","piano","queen","river","star","tree","umbrella","valley","water","xray","yacht","zebra"];

const RandomWord = () => {
  const [result, setResult] = useState<string[]>([]);
  const generate = () => setResult(Array.from({length: 5}, () => words[Math.floor(Math.random() * words.length)]));

  return (
    <>
      <Helmet><title>Random Word Generator</title></Helmet>
      <ToolLayout title="Random Word Generator" description="Generate random words" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <Button onClick={generate}><RefreshCw className="h-4 w-4 mr-2" />Generate Words</Button>
          {result.length > 0 && <Card><CardContent className="p-4"><div className="flex flex-wrap gap-2">{result.map((w,i) => <span key={i} className="bg-muted px-3 py-1 rounded cursor-pointer" onClick={() => { navigator.clipboard.writeText(w); toast.success("Copied!"); }}>{w}</span>)}</div></CardContent></Card>}
        </div>
      </ToolLayout>
    </>
  );
};
export default RandomWord;
