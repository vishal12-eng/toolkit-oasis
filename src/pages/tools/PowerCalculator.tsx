import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Calculator, Copy } from "lucide-react";

const PowerCalculator = () => {
  const [base, setBase] = useState("");
  const [exponent, setExponent] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const calculate = () => {
    const b = parseFloat(base);
    const e = parseFloat(exponent);
    
    if (isNaN(b) || isNaN(e)) {
      toast.error("Please enter valid numbers");
      return;
    }

    const power = Math.pow(b, e);
    
    if (!isFinite(power)) {
      setResult("Result is too large or undefined");
      return;
    }

    setResult(power.toString());
  };

  const copyResult = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      toast.success("Copied!");
    }
  };

  const commonPowers = [
    { base: 2, exponent: 10, result: 1024 },
    { base: 10, exponent: 6, result: 1000000 },
    { base: 2, exponent: 8, result: 256 },
    { base: 16, exponent: 2, result: 256 }
  ];

  return (
    <>
      <Helmet>
        <title>Power Calculator - Calculate Exponents | ToolBox Pro</title>
        <meta name="description" content="Calculate powers and exponents. Find the result of any base raised to any power." />
      </Helmet>
      <ToolLayout
        title="Power Calculator"
        description="Calculate powers and exponents"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["power", "exponent", "calculate", "math"]}
      >
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label className="mb-2 block">Base</Label>
              <Input
                type="number"
                placeholder="Enter base..."
                value={base}
                onChange={(e) => setBase(e.target.value)}
              />
            </div>
            <div>
              <Label className="mb-2 block">Exponent</Label>
              <Input
                type="number"
                placeholder="Enter exponent..."
                value={exponent}
                onChange={(e) => setExponent(e.target.value)}
              />
            </div>
          </div>

          <Button onClick={calculate} className="w-full">
            <Calculator className="h-4 w-4 mr-2" />Calculate Power
          </Button>

          {result && (
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-sm text-muted-foreground mb-2">
                  {base}<sup>{exponent}</sup> =
                </div>
                <div className="text-3xl font-bold font-mono break-all">{result}</div>
                <Button variant="outline" size="sm" onClick={copyResult} className="mt-4">
                  <Copy className="h-4 w-4 mr-2" />Copy
                </Button>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardContent className="p-4">
              <Label className="mb-3 block">Common Powers</Label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {commonPowers.map((p, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setBase(p.base.toString());
                      setExponent(p.exponent.toString());
                    }}
                  >
                    {p.base}<sup>{p.exponent}</sup> = {p.result}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default PowerCalculator;
