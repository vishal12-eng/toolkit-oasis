import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const NumberToWords = () => {
  const [number, setNumber] = useState("");

  const ones = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  const scales = ["", "thousand", "million", "billion", "trillion"];

  const convertToWords = (num: number): string => {
    if (num === 0) return "zero";
    if (num < 0) return "negative " + convertToWords(Math.abs(num));

    let words = "";
    let scaleIndex = 0;

    while (num > 0) {
      const chunk = num % 1000;
      if (chunk !== 0) {
        const chunkWords = convertChunk(chunk);
        words = chunkWords + (scales[scaleIndex] ? " " + scales[scaleIndex] : "") + (words ? " " + words : "");
      }
      num = Math.floor(num / 1000);
      scaleIndex++;
    }

    return words.trim();
  };

  const convertChunk = (num: number): string => {
    let result = "";
    
    if (num >= 100) {
      result += ones[Math.floor(num / 100)] + " hundred";
      num %= 100;
      if (num > 0) result += " ";
    }
    
    if (num >= 20) {
      result += tens[Math.floor(num / 10)];
      num %= 10;
      if (num > 0) result += "-" + ones[num];
    } else if (num > 0) {
      result += ones[num];
    }
    
    return result;
  };

  const numValue = parseInt(number);
  const words = !isNaN(numValue) && number !== "" ? convertToWords(numValue) : "";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(words);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Number to Words Converter - Spell Out Numbers</title>
        <meta name="description" content="Convert numbers to words. Spell out any number in English words." />
      </Helmet>
      <ToolLayout
        title="Number to Words Converter"
        description="Convert numbers to their English word representation"
        category="Unit Converters"
        categoryPath="/category/converters"
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="number">Enter Number</Label>
            <Input
              id="number"
              type="number"
              placeholder="Enter a number (e.g., 12345)"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
            />
          </div>

          {words && (
            <Card>
              <CardContent className="p-4">
                <Label className="mb-2 block">In Words</Label>
                <p className="text-lg font-medium capitalize">{words}</p>
                <Button onClick={copyToClipboard} variant="outline" size="sm" className="mt-4">
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default NumberToWords;
