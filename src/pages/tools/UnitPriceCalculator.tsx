import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart, DollarSign, Scale, Trash2 } from "lucide-react";

interface Item {
  id: number;
  name: string;
  price: string;
  quantity: string;
  unit: string;
}

const UnitPriceCalculator = () => {
  const [items, setItems] = useState<Item[]>([
    { id: 1, name: "Item A", price: "", quantity: "", unit: "oz" },
    { id: 2, name: "Item B", price: "", quantity: "", unit: "oz" }
  ]);

  const addItem = () => {
    const newId = Math.max(...items.map(i => i.id)) + 1;
    setItems([...items, { id: newId, name: `Item ${String.fromCharCode(64 + newId)}`, price: "", quantity: "", unit: "oz" }]);
  };

  const removeItem = (id: number) => {
    if (items.length > 2) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const updateItem = (id: number, field: keyof Item, value: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const calculateUnitPrice = (item: Item): number | null => {
    const price = parseFloat(item.price);
    const quantity = parseFloat(item.quantity);
    if (isNaN(price) || isNaN(quantity) || quantity === 0) return null;
    return price / quantity;
  };

  const getBestDeal = (): Item | null => {
    let bestItem: Item | null = null;
    let lowestPrice = Infinity;

    items.forEach(item => {
      const unitPrice = calculateUnitPrice(item);
      if (unitPrice !== null && unitPrice < lowestPrice) {
        lowestPrice = unitPrice;
        bestItem = item;
      }
    });

    return bestItem;
  };

  const bestDeal = getBestDeal();

  return (
    <>
      <Helmet>
        <title>Unit Price Calculator | ToolBox Pro</title>
        <meta name="description" content="Compare unit prices to find the best deal. Calculate price per unit for any products." />
      </Helmet>
      <ToolLayout
        title="Unit Price Calculator"
        description="Compare prices per unit to find the best deal"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["unit price", "compare", "best deal", "calculator"]}
      >
        <div className="space-y-6">
          {items.map((item) => {
            const unitPrice = calculateUnitPrice(item);
            const isBestDeal = bestDeal?.id === item.id && unitPrice !== null;
            
            return (
              <Card key={item.id} className={isBestDeal ? "border-green-500 bg-green-50 dark:bg-green-950" : ""}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShoppingCart className="h-4 w-4" />
                      <Input
                        value={item.name}
                        onChange={(e) => updateItem(item.id, "name", e.target.value)}
                        className="w-32 h-6 text-sm"
                      />
                      {isBestDeal && (
                        <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded">Best Deal!</span>
                      )}
                    </div>
                    {items.length > 2 && (
                      <Button variant="ghost" size="sm" onClick={() => removeItem(item.id)}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <Label className="text-xs">Price ($)</Label>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="5.99"
                        value={item.price}
                        onChange={(e) => updateItem(item.id, "price", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label className="text-xs">Quantity</Label>
                      <Input
                        type="number"
                        placeholder="16"
                        value={item.quantity}
                        onChange={(e) => updateItem(item.id, "quantity", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label className="text-xs">Unit</Label>
                      <Input
                        placeholder="oz"
                        value={item.unit}
                        onChange={(e) => updateItem(item.id, "unit", e.target.value)}
                      />
                    </div>
                  </div>
                  {unitPrice !== null && (
                    <div className="mt-3 p-2 bg-muted rounded">
                      <p className="text-sm">
                        <strong>Unit Price:</strong>{" "}
                        <span className={isBestDeal ? "text-green-600 font-bold" : ""}>
                          ${unitPrice.toFixed(4)} per {item.unit}
                        </span>
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}

          <Button onClick={addItem} variant="outline" className="w-full">
            + Add Another Item
          </Button>

          {bestDeal && calculateUnitPrice(bestDeal) !== null && (
            <Card className="border-green-500">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-green-600">
                  <Scale className="h-5 w-5" /> Best Value
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg">
                  <strong>{bestDeal.name}</strong> offers the best value at{" "}
                  <span className="text-green-600 font-bold">
                    ${calculateUnitPrice(bestDeal)?.toFixed(4)} per {bestDeal.unit}
                  </span>
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default UnitPriceCalculator;
