import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const SquareRootCalculator = () => {
  const [num, setNum] = useState("");
  const n = parseFloat(num);
  const result = !isNaN(n) && n >= 0 ? Math.sqrt(n) : null;

  return (
    <>
      <Helmet><title>Square Root Calculator</title></Helmet>
      <ToolLayout title="Square Root Calculator" description="Calculate square roots" category="Math & Calculators" categoryPath="/category/math">
        <div className="space-y-6">
          <div><Label>Enter Number</Label><Input type="number" min="0" value={num} onChange={(e) => setNum(e.target.value)} /></div>
          {result !== null && <Card><CardContent className="p-6 text-center"><p className="text-muted-foreground">√{num} =</p><p className="text-4xl font-bold">{result.toFixed(6)}</p></CardContent></Card>}
        </div>
      </ToolLayout>
    </>
  );
};
export default SquareRootCalculator;
