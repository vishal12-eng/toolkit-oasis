import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Shuffle } from "lucide-react";

const RandomNumber = () => {
  const [min, setMin] = useState("1");
  const [max, setMax] = useState("100");
  const [count, setCount] = useState("1");
  const [allowDuplicates, setAllowDuplicates] = useState(true);
  const [results, setResults] = useState<number[]>([]);

  const generate = () => {
    const minNum = parseInt(min) || 0;
    const maxNum = parseInt(max) || 100;
    const countNum = Math.min(parseInt(count) || 1, allowDuplicates ? 1000 : maxNum - minNum + 1);

    if (minNum > maxNum) {
      setResults([]);
      return;
    }

    const numbers: number[] = [];
    const range = maxNum - minNum + 1;

    if (allowDuplicates) {
      for (let i = 0; i < countNum; i++) {
        numbers.push(Math.floor(Math.random() * range) + minNum);
      }
    } else {
      const available = Array.from({ length: range }, (_, i) => minNum + i);
      for (let i = 0; i < countNum && available.length > 0; i++) {
        const index = Math.floor(Math.random() * available.length);
        numbers.push(available.splice(index, 1)[0]);
      }
    }

    setResults(numbers);
  };

  return (
    <>
      <Helmet>
        <title>Random Number Generator - Generate Random Numbers | ToolBox Pro</title>
        <meta name="description" content="Generate random numbers within a range. Options for multiple numbers and unique values." />
      </Helmet>
      <ToolLayout
        title="Random Number Generator"
        description="Generate random numbers"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["random", "number", "generate", "math"]}
      >
        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="min" className="mb-2 block">Minimum</Label>
              <Input
                id="min"
                type="number"
                value={min}
                onChange={(e) => setMin(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="max" className="mb-2 block">Maximum</Label>
              <Input
                id="max"
                type="number"
                value={max}
                onChange={(e) => setMax(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="count" className="mb-2 block">Count</Label>
              <Input
                id="count"
                type="number"
                value={count}
                onChange={(e) => setCount(e.target.value)}
                min="1"
                max="1000"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Switch checked={allowDuplicates} onCheckedChange={setAllowDuplicates} id="dups" />
            <Label htmlFor="dups">Allow Duplicates</Label>
          </div>

          <Button onClick={generate} size="lg" className="w-full">
            <Shuffle className="w-5 h-5 mr-2" />
            Generate Random Numbers
          </Button>

          {results.length > 0 && (
            <div className="p-6 bg-secondary rounded-xl">
              {results.length === 1 ? (
                <p className="text-6xl font-bold text-center text-primary">{results[0]}</p>
              ) : (
                <div className="flex flex-wrap gap-2 justify-center">
                  {results.map((num, i) => (
                    <span key={i} className="px-4 py-2 bg-background rounded-lg font-mono text-lg">
                      {num}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default RandomNumber;
