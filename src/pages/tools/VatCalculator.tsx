import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator, Plus, Minus } from "lucide-react";

const VatCalculator = () => {
  const [amount, setAmount] = useState("");
  const [vatRate, setVatRate] = useState("20");
  const [mode, setMode] = useState<"add" | "remove">("add");
  const [results, setResults] = useState<any>(null);

  const calculate = () => {
    const value = parseFloat(amount);
    const rate = parseFloat(vatRate);

    if (isNaN(value) || isNaN(rate)) return;

    if (mode === "add") {
      const vatAmount = value * (rate / 100);
      const total = value + vatAmount;
      setResults({
        netAmount: value.toFixed(2),
        vatAmount: vatAmount.toFixed(2),
        grossAmount: total.toFixed(2)
      });
    } else {
      const netAmount = value / (1 + rate / 100);
      const vatAmount = value - netAmount;
      setResults({
        netAmount: netAmount.toFixed(2),
        vatAmount: vatAmount.toFixed(2),
        grossAmount: value.toFixed(2)
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>VAT Calculator | ToolBox Pro</title>
        <meta name="description" content="Calculate VAT (Value Added Tax). Add or remove VAT from any amount with customizable tax rates." />
      </Helmet>
      <ToolLayout
        title="VAT Calculator"
        description="Add or remove VAT from any amount"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["vat", "tax", "gst", "calculator"]}
      >
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <Button
              variant={mode === "add" ? "default" : "outline"}
              onClick={() => setMode("add")}
              className="flex items-center gap-2"
            >
              <Plus className="h-4 w-4" /> Add VAT
            </Button>
            <Button
              variant={mode === "remove" ? "default" : "outline"}
              onClick={() => setMode("remove")}
              className="flex items-center gap-2"
            >
              <Minus className="h-4 w-4" /> Remove VAT
            </Button>
          </div>

          <div>
            <Label htmlFor="amount" className="mb-2 block">
              {mode === "add" ? "Net Amount (before VAT)" : "Gross Amount (including VAT)"}
            </Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              placeholder="100.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div>
            <Label className="mb-2 block">VAT Rate</Label>
            <Select value={vatRate} onValueChange={setVatRate}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5% (Reduced Rate)</SelectItem>
                <SelectItem value="10">10%</SelectItem>
                <SelectItem value="15">15%</SelectItem>
                <SelectItem value="18">18%</SelectItem>
                <SelectItem value="20">20% (Standard UK/EU)</SelectItem>
                <SelectItem value="21">21%</SelectItem>
                <SelectItem value="23">23%</SelectItem>
                <SelectItem value="25">25%</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={calculate} className="w-full">
            <Calculator className="h-4 w-4 mr-2" /> Calculate
          </Button>

          {results && (
            <div className="grid sm:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Net Amount</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">${results.netAmount}</p>
                  <p className="text-xs text-muted-foreground">Before VAT</p>
                </CardContent>
              </Card>
              <Card className="border-orange-500">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">VAT Amount</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-orange-500">${results.vatAmount}</p>
                  <p className="text-xs text-muted-foreground">{vatRate}% VAT</p>
                </CardContent>
              </Card>
              <Card className="border-primary">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Gross Amount</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-primary">${results.grossAmount}</p>
                  <p className="text-xs text-muted-foreground">Including VAT</p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default VatCalculator;
