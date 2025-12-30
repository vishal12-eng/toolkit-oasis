import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const TriangleCalculator = () => {
  const [base, setBase] = useState(""); const [height, setHeight] = useState("");
  const [a, setA] = useState(""); const [b, setB] = useState(""); const [c, setC] = useState("");
  const bv = parseFloat(base), hv = parseFloat(height);
  const av = parseFloat(a), bsv = parseFloat(b), cv = parseFloat(c);
  const area = !isNaN(bv) && !isNaN(hv) ? (0.5 * bv * hv).toFixed(4) : null;
  const perimeter = !isNaN(av) && !isNaN(bsv) && !isNaN(cv) ? (av + bsv + cv).toFixed(4) : null;
  const heronArea = () => { if (isNaN(av) || isNaN(bsv) || isNaN(cv)) return null; const s = (av + bsv + cv) / 2; return Math.sqrt(s * (s-av) * (s-bsv) * (s-cv)).toFixed(4); };

  return (
    <>
      <Helmet><title>Triangle Calculator</title></Helmet>
      <ToolLayout title="Triangle Calculator" description="Calculate triangle properties" category="Math & Calculators" categoryPath="/category/math">
        <div className="space-y-6">
          <Card><CardContent className="p-4"><Label className="mb-2 block">Base & Height Method</Label><div className="grid sm:grid-cols-2 gap-4"><div><Label>Base</Label><Input type="number" value={base} onChange={(e) => setBase(e.target.value)} /></div><div><Label>Height</Label><Input type="number" value={height} onChange={(e) => setHeight(e.target.value)} /></div></div>{area && <p className="mt-4">Area: <strong>{area}</strong></p>}</CardContent></Card>
          <Card><CardContent className="p-4"><Label className="mb-2 block">Three Sides (Heron's Formula)</Label><div className="grid sm:grid-cols-3 gap-4"><div><Label>Side a</Label><Input type="number" value={a} onChange={(e) => setA(e.target.value)} /></div><div><Label>Side b</Label><Input type="number" value={b} onChange={(e) => setB(e.target.value)} /></div><div><Label>Side c</Label><Input type="number" value={c} onChange={(e) => setC(e.target.value)} /></div></div>{heronArea() && <p className="mt-4">Area: <strong>{heronArea()}</strong> | Perimeter: <strong>{perimeter}</strong></p>}</CardContent></Card>
        </div>
      </ToolLayout>
    </>
  );
};
export default TriangleCalculator;
