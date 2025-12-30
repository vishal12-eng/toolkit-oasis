import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RefreshCw } from "lucide-react";

const RandomDate = () => {
  const [start, setStart] = useState("2020-01-01");
  const [end, setEnd] = useState("2025-12-31");
  const [result, setResult] = useState("");

  const generate = () => {
    const s = new Date(start).getTime();
    const e = new Date(end).getTime();
    const random = new Date(s + Math.random() * (e - s));
    setResult(random.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
  };

  return (
    <>
      <Helmet><title>Random Date Generator</title></Helmet>
      <ToolLayout title="Random Date Generator" description="Generate random dates" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><Label>Start Date</Label><Input type="date" value={start} onChange={(e) => setStart(e.target.value)} /></div>
            <div><Label>End Date</Label><Input type="date" value={end} onChange={(e) => setEnd(e.target.value)} /></div>
          </div>
          <Button onClick={generate}><RefreshCw className="h-4 w-4 mr-2" />Generate</Button>
          {result && <Card><CardContent className="p-6 text-center"><p className="text-2xl font-bold">{result}</p></CardContent></Card>}
        </div>
      </ToolLayout>
    </>
  );
};
export default RandomDate;
