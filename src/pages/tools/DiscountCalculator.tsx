import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const DiscountCalculator = () => {
  const [originalPrice, setOriginalPrice] = useState("");
  const [discountPercent, setDiscountPercent] = useState("");

  const result = useMemo(() => {
    const price = parseFloat(originalPrice) || 0;
    const discount = parseFloat(discountPercent) || 0;

    const savings = price * (discount / 100);
    const finalPrice = price - savings;

    return { savings, finalPrice };
  }, [originalPrice, discountPercent]);

  const quickDiscounts = [10, 15, 20, 25, 30, 40, 50, 75];

  return (
    <>
      <Helmet>
        <title>Discount Calculator - Calculate Sale Prices | ToolBox Pro</title>
        <meta name="description" content="Calculate discounts and sale prices. Find out how much you save with any discount percentage." />
      </Helmet>
      <ToolLayout
        title="Discount Calculator"
        description="Calculate discounts and sale prices"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["discount", "sale", "price", "savings"]}
      >
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="price" className="mb-2 block">Original Price ($)</Label>
              <Input
                id="price"
                type="number"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                placeholder="100.00"
                className="text-lg"
              />
            </div>
            <div>
              <Label htmlFor="discount" className="mb-2 block">Discount (%)</Label>
              <Input
                id="discount"
                type="number"
                value={discountPercent}
                onChange={(e) => setDiscountPercent(e.target.value)}
                placeholder="20"
                className="text-lg"
              />
            </div>
          </div>

          <div className="flex gap-2 flex-wrap">
            {quickDiscounts.map(d => (
              <button
                key={d}
                onClick={() => setDiscountPercent(d.toString())}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  discountPercent === d.toString()
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary hover:bg-secondary/80'
                }`}
              >
                {d}% off
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 bg-green-500/20 rounded-xl text-center">
              <p className="text-sm text-muted-foreground mb-1">You Save</p>
              <p className="text-3xl font-bold text-green-400">${result.savings.toFixed(2)}</p>
            </div>
            <div className="p-6 bg-primary/20 rounded-xl text-center">
              <p className="text-sm text-muted-foreground mb-1">Final Price</p>
              <p className="text-3xl font-bold text-primary">${result.finalPrice.toFixed(2)}</p>
            </div>
          </div>

          {originalPrice && discountPercent && (
            <div className="p-4 bg-secondary rounded-lg text-center">
              <p className="text-lg">
                <span className="line-through text-muted-foreground">${parseFloat(originalPrice).toFixed(2)}</span>
                <span className="mx-2">→</span>
                <span className="text-primary font-bold">${result.finalPrice.toFixed(2)}</span>
                <span className="ml-2 text-green-400">(-{discountPercent}%)</span>
              </p>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default DiscountCalculator;
