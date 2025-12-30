import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const PythagoreanCalculator = () => {
  const [a, setA] = useState(""); const [b, setB] = useState(""); const [c, setC] = useState("");
  const av = parseFloat(a), bv = parseFloat(b), cv = parseFloat(c);
  const result = () => {
    if (!isNaN(av) && !isNaN(bv) && isNaN(cv)) return `c = ${Math.sqrt(av*av + bv*bv).toFixed(4)}`;
    if (!isNaN(av) && isNaN(bv) && !isNaN(cv)) return `b = ${Math.sqrt(cv*cv - av*av).toFixed(4)}`;
    if (isNaN(av) && !isNaN(bv) && !isNaN(cv)) return `a = ${Math.sqrt(cv*cv - bv*bv).toFixed(4)}`;
    return null;
  };

  return (
    <>
      <Helmet><title>Pythagorean Theorem Calculator</title></Helmet>
      <ToolLayout title="Pythagorean Theorem" description="Calculate a² + b² = c²" category="Math & Calculators" categoryPath="/category/math">
        <div className="space-y-6">
          <p className="text-muted-foreground">Leave one field empty to calculate it</p>
          <div className="grid sm:grid-cols-3 gap-4">
            <div><Label>Side a</Label><Input type="number" value={a} onChange={(e) => setA(e.target.value)} /></div>
            <div><Label>Side b</Label><Input type="number" value={b} onChange={(e) => setB(e.target.value)} /></div>
            <div><Label>Hypotenuse c</Label><Input type="number" value={c} onChange={(e) => setC(e.target.value)} /></div>
          </div>
          {result() && <Card><CardContent className="p-6 text-center"><p className="text-2xl font-bold">{result()}</p></CardContent></Card>}
        </div>
      </ToolLayout>
    </>
  );
};
export default PythagoreanCalculator;
