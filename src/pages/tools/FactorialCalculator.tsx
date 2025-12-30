import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const FactorialCalculator = () => {
  const [num, setNum] = useState("");
  const factorial = (n: number): bigint => n <= 1 ? 1n : BigInt(n) * factorial(n - 1);
  const n = parseInt(num);
  const result = !isNaN(n) && n >= 0 && n <= 170 ? factorial(n).toString() : null;

  return (
    <>
      <Helmet><title>Factorial Calculator</title></Helmet>
      <ToolLayout title="Factorial Calculator" description="Calculate factorial of numbers" category="Math & Calculators" categoryPath="/category/math">
        <div className="space-y-6">
          <div><Label>Enter Number (0-170)</Label><Input type="number" min="0" max="170" value={num} onChange={(e) => setNum(e.target.value)} /></div>
          {result && <Card><CardContent className="p-4"><Label>{num}! =</Label><p className="text-lg font-mono break-all mt-2">{result}</p></CardContent></Card>}
        </div>
      </ToolLayout>
    </>
  );
};
export default FactorialCalculator;
