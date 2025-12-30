import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const RatioCalculator = () => {
  const [a, setA] = useState(""); const [b, setB] = useState("");
  const [c, setC] = useState(""); const [d, setD] = useState("");

  const calculate = () => {
    const av = parseFloat(a), bv = parseFloat(b), cv = parseFloat(c), dv = parseFloat(d);
    if (!isNaN(av) && !isNaN(bv) && !isNaN(cv) && isNaN(dv)) return (bv * cv / av).toFixed(2);
    if (!isNaN(av) && !isNaN(bv) && isNaN(cv) && !isNaN(dv)) return (av * dv / bv).toFixed(2);
    if (!isNaN(av) && isNaN(bv) && !isNaN(cv) && !isNaN(dv)) return (av * dv / cv).toFixed(2);
    if (isNaN(av) && !isNaN(bv) && !isNaN(cv) && !isNaN(dv)) return (bv * cv / dv).toFixed(2);
    return null;
  };

  const gcd = (x: number, y: number): number => y === 0 ? x : gcd(y, x % y);
  const simplify = () => {
    const av = parseInt(a), bv = parseInt(b);
    if (isNaN(av) || isNaN(bv) || av === 0 || bv === 0) return null;
    const g = gcd(Math.abs(av), Math.abs(bv));
    return `${av/g} : ${bv/g}`;
  };

  return (
    <>
      <Helmet><title>Ratio Calculator</title></Helmet>
      <ToolLayout title="Ratio Calculator" description="Calculate and simplify ratios" category="Math & Calculators" categoryPath="/category/math">
        <div className="space-y-6">
          <Card><CardContent className="p-4"><Label>Solve for missing value: A:B = C:D</Label><div className="flex items-center gap-2 mt-4"><Input placeholder="A" value={a} onChange={(e) => setA(e.target.value)} className="w-20" /><span>:</span><Input placeholder="B" value={b} onChange={(e) => setB(e.target.value)} className="w-20" /><span>=</span><Input placeholder="C" value={c} onChange={(e) => setC(e.target.value)} className="w-20" /><span>:</span><Input placeholder="D" value={d} onChange={(e) => setD(e.target.value)} className="w-20" /></div>{calculate() && <p className="mt-4 text-lg">Missing value: <strong>{calculate()}</strong></p>}</CardContent></Card>
          <Card><CardContent className="p-4"><Label>Simplify Ratio</Label>{simplify() && <p className="mt-2 text-lg">Simplified: <strong>{simplify()}</strong></p>}</CardContent></Card>
        </div>
      </ToolLayout>
    </>
  );
};
export default RatioCalculator;
