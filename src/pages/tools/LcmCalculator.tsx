import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const LcmCalculator = () => {
  const [nums, setNums] = useState("");
  const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
  const lcm = (a: number, b: number) => (a * b) / gcd(a, b);
  const values = nums.split(",").map(n => parseInt(n.trim())).filter(n => !isNaN(n));
  const result = values.length >= 2 ? values.reduce((a, b) => lcm(a, b)) : null;

  return (
    <>
      <Helmet><title>LCM Calculator</title></Helmet>
      <ToolLayout title="LCM Calculator" description="Calculate Least Common Multiple" category="Math & Calculators" categoryPath="/category/math">
        <div className="space-y-6">
          <div><Label>Enter numbers (comma separated)</Label><Input placeholder="12, 18, 24" value={nums} onChange={(e) => setNums(e.target.value)} /></div>
          {result && <Card><CardContent className="p-6 text-center"><p className="text-muted-foreground">LCM of {values.join(", ")}</p><p className="text-4xl font-bold mt-2">{result}</p></CardContent></Card>}
        </div>
      </ToolLayout>
    </>
  );
};
export default LcmCalculator;
