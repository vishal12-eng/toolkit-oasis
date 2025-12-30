import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Calculator, Copy } from "lucide-react";

const LogCalculator = () => {
  const [number, setNumber] = useState("");
  const [base, setBase] = useState("10");
  const [results, setResults] = useState<{ log10: string; ln: string; log2: string; custom: string } | null>(null);

  const calculate = () => {
    const n = parseFloat(number);
    const b = parseFloat(base);
    
    if (isNaN(n) || n <= 0) {
      toast.error("Please enter a positive number");
      return;
    }

    if (isNaN(b) || b <= 0 || b === 1) {
      toast.error("Base must be positive and not equal to 1");
      return;
    }

    setResults({
      log10: Math.log10(n).toFixed(10).replace(/\.?0+$/, ""),
      ln: Math.log(n).toFixed(10).replace(/\.?0+$/, ""),
      log2: Math.log2(n).toFixed(10).replace(/\.?0+$/, ""),
      custom: (Math.log(n) / Math.log(b)).toFixed(10).replace(/\.?0+$/, "")
    });
  };

  const copyResult = (value: string) => {
    navigator.clipboard.writeText(value);
    toast.success("Copied!");
  };

  return (
    <>
      <Helmet>
        <title>Logarithm Calculator - Calculate Log Values | ToolBox Pro</title>
        <meta name="description" content="Calculate logarithms with any base. Natural log, log base 10, log base 2, and custom base logarithms." />
      </Helmet>
      <ToolLayout
        title="Logarithm Calculator"
        description="Calculate logarithms with any base"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["logarithm", "log", "calculate", "math"]}
      >
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label className="mb-2 block">Number</Label>
              <Input
                type="number"
                placeholder="Enter number..."
                value={number}
                onChange={(e) => setNumber(e.target.value)}
              />
            </div>
            <div>
              <Label className="mb-2 block">Custom Base</Label>
              <Input
                type="number"
                placeholder="10"
                value={base}
                onChange={(e) => setBase(e.target.value)}
              />
            </div>
          </div>

          <Button onClick={calculate} className="w-full">
            <Calculator className="h-4 w-4 mr-2" />Calculate Logarithms
          </Button>

          {results && (
            <div className="grid sm:grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">log₁₀({number})</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                  <span className="font-mono text-lg">{results.log10}</span>
                  <Button variant="ghost" size="sm" onClick={() => copyResult(results.log10)}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">ln({number})</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                  <span className="font-mono text-lg">{results.ln}</span>
                  <Button variant="ghost" size="sm" onClick={() => copyResult(results.ln)}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">log₂({number})</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                  <span className="font-mono text-lg">{results.log2}</span>
                  <Button variant="ghost" size="sm" onClick={() => copyResult(results.log2)}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">log<sub>{base}</sub>({number})</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                  <span className="font-mono text-lg">{results.custom}</span>
                  <Button variant="ghost" size="sm" onClick={() => copyResult(results.custom)}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">
                <strong>Formulas:</strong><br />
                log₁₀(x) = Common logarithm<br />
                ln(x) = Natural logarithm (base e ≈ 2.718)<br />
                log₂(x) = Binary logarithm<br />
                logₐ(x) = log(x) / log(a)
              </p>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default LogCalculator;
