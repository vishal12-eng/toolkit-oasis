import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const FractionCalculator = () => {
  const [n1, setN1] = useState(""); const [d1, setD1] = useState("");
  const [n2, setN2] = useState(""); const [d2, setD2] = useState("");
  const [op, setOp] = useState("+");

  const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
  const simplify = (n: number, d: number) => { const g = gcd(Math.abs(n), Math.abs(d)); return [n/g, d/g]; };

  const calculate = () => {
    const a = parseInt(n1), b = parseInt(d1), c = parseInt(n2), d = parseInt(d2);
    if ([a,b,c,d].some(isNaN) || b === 0 || d === 0) return null;
    let rn = 0, rd = 1;
    switch(op) {
      case "+": rn = a*d + c*b; rd = b*d; break;
      case "-": rn = a*d - c*b; rd = b*d; break;
      case "*": rn = a*c; rd = b*d; break;
      case "/": rn = a*d; rd = b*c; break;
    }
    return simplify(rn, rd);
  };

  const result = calculate();

  return (
    <>
      <Helmet><title>Fraction Calculator</title></Helmet>
      <ToolLayout title="Fraction Calculator" description="Add, subtract, multiply, divide fractions" category="Math & Calculators" categoryPath="/category/math">
        <div className="space-y-6">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex flex-col items-center"><Input value={n1} onChange={(e) => setN1(e.target.value)} className="w-16 text-center" /><div className="border-t w-16 my-1" /><Input value={d1} onChange={(e) => setD1(e.target.value)} className="w-16 text-center" /></div>
            <Select value={op} onValueChange={setOp}><SelectTrigger className="w-16"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="+">+</SelectItem><SelectItem value="-">−</SelectItem><SelectItem value="*">×</SelectItem><SelectItem value="/">÷</SelectItem></SelectContent></Select>
            <div className="flex flex-col items-center"><Input value={n2} onChange={(e) => setN2(e.target.value)} className="w-16 text-center" /><div className="border-t w-16 my-1" /><Input value={d2} onChange={(e) => setD2(e.target.value)} className="w-16 text-center" /></div>
            <span className="text-2xl">=</span>
            {result && <div className="flex flex-col items-center"><span className="text-xl font-bold">{result[0]}</span><div className="border-t w-12" /><span className="text-xl font-bold">{result[1]}</span></div>}
          </div>
        </div>
      </ToolLayout>
    </>
  );
};
export default FractionCalculator;
