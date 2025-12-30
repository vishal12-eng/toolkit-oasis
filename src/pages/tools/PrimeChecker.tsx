import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const PrimeChecker = () => {
  const [num, setNum] = useState("");
  const isPrime = (n: number) => { if (n < 2) return false; for (let i = 2; i <= Math.sqrt(n); i++) if (n % i === 0) return false; return true; };
  const n = parseInt(num);
  const prime = !isNaN(n) ? isPrime(n) : null;

  return (
    <>
      <Helmet><title>Prime Number Checker</title></Helmet>
      <ToolLayout title="Prime Number Checker" description="Check if a number is prime" category="Math & Calculators" categoryPath="/category/math">
        <div className="space-y-6">
          <div><Label>Enter Number</Label><Input type="number" value={num} onChange={(e) => setNum(e.target.value)} /></div>
          {prime !== null && <Card><CardContent className="p-6 text-center"><p className="text-3xl font-bold mb-2">{num}</p><Badge variant={prime ? "default" : "secondary"}>{prime ? "Prime Number" : "Not Prime"}</Badge></CardContent></Card>}
        </div>
      </ToolLayout>
    </>
  );
};
export default PrimeChecker;
