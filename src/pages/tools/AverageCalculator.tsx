import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const AverageCalculator = () => {
  const [nums, setNums] = useState("");
  const values = nums.split(",").map(n => parseFloat(n.trim())).filter(n => !isNaN(n)).sort((a,b) => a-b);
  const mean = values.length ? (values.reduce((a,b) => a+b, 0) / values.length).toFixed(2) : null;
  const median = values.length ? (values.length % 2 === 0 ? (values[values.length/2-1] + values[values.length/2])/2 : values[Math.floor(values.length/2)]).toFixed(2) : null;
  const mode = () => { const freq: Record<number,number> = {}; values.forEach(v => freq[v] = (freq[v]||0)+1); const max = Math.max(...Object.values(freq)); return Object.keys(freq).filter(k => freq[parseFloat(k)] === max).join(", "); };

  return (
    <>
      <Helmet><title>Average Calculator</title></Helmet>
      <ToolLayout title="Average Calculator" description="Calculate mean, median, mode" category="Math & Calculators" categoryPath="/category/math">
        <div className="space-y-6">
          <div><Label>Enter numbers (comma separated)</Label><Input placeholder="10, 20, 30, 40" value={nums} onChange={(e) => setNums(e.target.value)} /></div>
          {values.length > 0 && <div className="grid sm:grid-cols-3 gap-4">{[["Mean", mean], ["Median", median], ["Mode", mode()]].map(([label, val]) => <Card key={label as string}><CardContent className="p-4 text-center"><p className="text-muted-foreground">{label}</p><p className="text-2xl font-bold">{val}</p></CardContent></Card>)}</div>}
        </div>
      </ToolLayout>
    </>
  );
};
export default AverageCalculator;
