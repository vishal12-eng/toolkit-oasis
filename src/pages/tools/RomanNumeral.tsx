import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const RomanNumeral = () => {
  const [decimal, setDecimal] = useState("");
  const [roman, setRoman] = useState("");

  const romanNumerals: [number, string][] = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
    [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
    [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]
  ];

  const toRoman = (num: number): string => {
    if (num < 1 || num > 3999) return "Invalid (1-3999)";
    let result = "";
    for (const [value, symbol] of romanNumerals) {
      while (num >= value) {
        result += symbol;
        num -= value;
      }
    }
    return result;
  };

  const toDecimal = (str: string): number | string => {
    const romanMap: { [key: string]: number } = {
      I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000
    };
    
    const upper = str.toUpperCase();
    if (!/^[IVXLCDM]+$/.test(upper)) return "Invalid";
    
    let result = 0;
    for (let i = 0; i < upper.length; i++) {
      const current = romanMap[upper[i]];
      const next = romanMap[upper[i + 1]] || 0;
      if (current < next) {
        result -= current;
      } else {
        result += current;
      }
    }
    return result;
  };

  const decimalValue = parseInt(decimal);
  const romanResult = !isNaN(decimalValue) && decimal !== "" ? toRoman(decimalValue) : "";
  const decimalResult = roman !== "" ? toDecimal(roman) : "";

  return (
    <>
      <Helmet>
        <title>Roman Numeral Converter - Decimal to Roman Numerals</title>
        <meta name="description" content="Convert between decimal numbers and Roman numerals. Supports numbers 1-3999." />
      </Helmet>
      <ToolLayout
        title="Roman Numeral Converter"
        description="Convert between decimal numbers and Roman numerals"
        category="Unit Converters"
        categoryPath="/category/converters"
      >
        <Tabs defaultValue="to-roman" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="to-roman">Decimal → Roman</TabsTrigger>
            <TabsTrigger value="to-decimal">Roman → Decimal</TabsTrigger>
          </TabsList>
          
          <TabsContent value="to-roman" className="space-y-6">
            <div>
              <Label htmlFor="decimal">Decimal Number (1-3999)</Label>
              <Input
                id="decimal"
                type="number"
                min="1"
                max="3999"
                placeholder="Enter a number"
                value={decimal}
                onChange={(e) => setDecimal(e.target.value)}
              />
            </div>
            {romanResult && (
              <Card>
                <CardContent className="p-4 text-center">
                  <Label className="mb-2 block">Roman Numeral</Label>
                  <p className="text-4xl font-bold font-serif">{romanResult}</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
          
          <TabsContent value="to-decimal" className="space-y-6">
            <div>
              <Label htmlFor="roman">Roman Numeral</Label>
              <Input
                id="roman"
                placeholder="Enter Roman numeral (e.g., MCMLIV)"
                value={roman}
                onChange={(e) => setRoman(e.target.value.toUpperCase())}
              />
            </div>
            {decimalResult !== "" && (
              <Card>
                <CardContent className="p-4 text-center">
                  <Label className="mb-2 block">Decimal Number</Label>
                  <p className="text-4xl font-bold">{decimalResult}</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>

        <Card className="mt-6">
          <CardContent className="p-4">
            <Label className="mb-2 block">Roman Numeral Reference</Label>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-4 text-center">
              {[["I", "1"], ["V", "5"], ["X", "10"], ["L", "50"], ["C", "100"], ["D", "500"], ["M", "1000"]].map(([r, d]) => (
                <div key={r} className="bg-muted p-2 rounded">
                  <p className="font-serif text-lg font-bold">{r}</p>
                  <p className="text-sm text-muted-foreground">{d}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </ToolLayout>
    </>
  );
};

export default RomanNumeral;
