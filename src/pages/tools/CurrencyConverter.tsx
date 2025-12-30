import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRightLeft, Info } from "lucide-react";

const CurrencyConverter = () => {
  const [amount, setAmount] = useState("100");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");

  // Static exchange rates (for demo - in production use an API)
  const rates: Record<string, number> = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    JPY: 149.50,
    CAD: 1.36,
    AUD: 1.53,
    CHF: 0.88,
    CNY: 7.24,
    INR: 83.12,
    MXN: 17.15,
    BRL: 4.97,
    KRW: 1298.50
  };

  const currencies = Object.keys(rates);

  const convert = () => {
    const value = parseFloat(amount) || 0;
    const inUSD = value / rates[fromCurrency];
    return (inUSD * rates[toCurrency]).toFixed(2);
  };

  const swap = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  const getRate = () => {
    const rate = (rates[toCurrency] / rates[fromCurrency]).toFixed(4);
    return `1 ${fromCurrency} = ${rate} ${toCurrency}`;
  };

  return (
    <>
      <Helmet>
        <title>Currency Converter - Exchange Rate Calculator | ToolBox Pro</title>
        <meta name="description" content="Convert between currencies with our currency converter. USD, EUR, GBP, JPY and more." />
      </Helmet>
      <ToolLayout
        title="Currency Converter"
        description="Convert between world currencies"
        category="Converters"
        categoryPath="/category/converters"
        keywords={["currency", "money", "exchange", "rate"]}
      >
        <div className="space-y-6">
          <div className="grid sm:grid-cols-5 gap-4 items-end">
            <div className="sm:col-span-2">
              <Label className="mb-2 block">Amount</Label>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="100"
              />
            </div>
            <div className="sm:col-span-1">
              <Label className="mb-2 block">From</Label>
              <Select value={fromCurrency} onValueChange={setFromCurrency}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {currencies.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-center">
              <Button variant="outline" size="icon" onClick={swap}>
                <ArrowRightLeft className="h-4 w-4" />
              </Button>
            </div>
            <div className="sm:col-span-1">
              <Label className="mb-2 block">To</Label>
              <Select value={toCurrency} onValueChange={setToCurrency}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {currencies.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-sm text-muted-foreground mb-2">{getRate()}</div>
              <div className="text-4xl font-bold">
                {convert()} {toCurrency}
              </div>
              <div className="text-lg text-muted-foreground mt-2">
                = {amount} {fromCurrency}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-muted/50">
            <CardContent className="p-4 flex items-start gap-2">
              <Info className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground">
                Exchange rates are for demonstration purposes only and may not reflect current market rates. 
                For accurate conversions, please use a live exchange rate API.
              </p>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default CurrencyConverter;
