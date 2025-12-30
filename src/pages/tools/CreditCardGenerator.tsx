import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";

const CreditCardGenerator = () => {
  const [cards, setCards] = useState<{type: string; number: string; exp: string; cvv: string}[]>([]);

  const luhn = (num: string) => {
    let sum = 0;
    for (let i = 0; i < num.length; i++) {
      let d = parseInt(num[num.length - 1 - i]);
      if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
      sum += d;
    }
    return sum % 10 === 0;
  };

  const generateCard = (prefix: string, length: number) => {
    let num = prefix;
    while (num.length < length - 1) num += Math.floor(Math.random() * 10);
    for (let i = 0; i <= 9; i++) { if (luhn(num + i)) return num + i; }
    return num + "0";
  };

  const generate = () => {
    const types = [
      { name: "Visa", prefix: "4", length: 16 },
      { name: "MasterCard", prefix: "5" + Math.floor(Math.random() * 5 + 1), length: 16 },
      { name: "Amex", prefix: "3" + (Math.random() > 0.5 ? "4" : "7"), length: 15 },
      { name: "Discover", prefix: "6011", length: 16 },
    ];
    setCards(types.map(t => ({
      type: t.name,
      number: generateCard(t.prefix, t.length).replace(/(.{4})/g, "$1 ").trim(),
      exp: `${String(Math.floor(Math.random() * 12) + 1).padStart(2, "0")}/${Math.floor(Math.random() * 5) + 25}`,
      cvv: String(Math.floor(Math.random() * (t.name === "Amex" ? 9000 : 900)) + (t.name === "Amex" ? 1000 : 100)),
    })));
  };

  return (
    <>
      <Helmet><title>Test Credit Card Generator</title></Helmet>
      <ToolLayout title="Test Credit Card Generator" description="Generate valid test credit card numbers" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <p className="text-sm text-muted-foreground">⚠️ These are TEST numbers only. They pass Luhn validation but are not real cards.</p>
          <Button onClick={generate}><RefreshCw className="h-4 w-4 mr-2" />Generate Cards</Button>
          {cards.length > 0 && (
            <div className="grid sm:grid-cols-2 gap-4">
              {cards.map((card, i) => (
                <Card key={i} className="cursor-pointer" onClick={() => { navigator.clipboard.writeText(card.number.replace(/\s/g, "")); toast.success("Copied!"); }}>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground mb-1">{card.type}</p>
                    <p className="font-mono text-lg">{card.number}</p>
                    <div className="flex gap-4 mt-2 text-sm"><span>Exp: {card.exp}</span><span>CVV: {card.cvv}</span></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default CreditCardGenerator;
