import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TrendingUp, TrendingDown, Minus, Calendar } from "lucide-react";

const CURRENCIES = [
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "GBP", name: "British Pound", symbol: "£" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$" },
  { code: "CHF", name: "Swiss Franc", symbol: "Fr" },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥" },
  { code: "INR", name: "Indian Rupee", symbol: "₹" },
  { code: "MXN", name: "Mexican Peso", symbol: "$" },
  { code: "BRL", name: "Brazilian Real", symbol: "R$" },
  { code: "KRW", name: "South Korean Won", symbol: "₩" },
];

// Simulated historical exchange rates (base: USD)
const HISTORICAL_RATES: Record<string, Record<string, number>> = {
  "2024-01": { EUR: 0.92, GBP: 0.79, JPY: 148.2, AUD: 1.52, CAD: 1.34, CHF: 0.87, CNY: 7.18, INR: 83.1, MXN: 17.2, BRL: 4.95, KRW: 1320 },
  "2024-02": { EUR: 0.93, GBP: 0.80, JPY: 150.5, AUD: 1.54, CAD: 1.35, CHF: 0.88, CNY: 7.20, INR: 83.5, MXN: 17.1, BRL: 4.98, KRW: 1335 },
  "2024-03": { EUR: 0.92, GBP: 0.79, JPY: 151.8, AUD: 1.53, CAD: 1.36, CHF: 0.89, CNY: 7.22, INR: 83.3, MXN: 16.9, BRL: 5.02, KRW: 1350 },
  "2024-04": { EUR: 0.94, GBP: 0.80, JPY: 154.2, AUD: 1.55, CAD: 1.37, CHF: 0.91, CNY: 7.24, INR: 83.6, MXN: 17.0, BRL: 5.10, KRW: 1380 },
  "2024-05": { EUR: 0.93, GBP: 0.79, JPY: 157.1, AUD: 1.52, CAD: 1.36, CHF: 0.90, CNY: 7.25, INR: 83.4, MXN: 16.8, BRL: 5.15, KRW: 1365 },
  "2024-06": { EUR: 0.93, GBP: 0.78, JPY: 160.5, AUD: 1.51, CAD: 1.37, CHF: 0.89, CNY: 7.27, INR: 83.5, MXN: 18.2, BRL: 5.45, KRW: 1390 },
  "2024-07": { EUR: 0.92, GBP: 0.77, JPY: 157.8, AUD: 1.50, CAD: 1.38, CHF: 0.88, CNY: 7.26, INR: 83.7, MXN: 17.9, BRL: 5.55, KRW: 1375 },
  "2024-08": { EUR: 0.91, GBP: 0.77, JPY: 146.5, AUD: 1.49, CAD: 1.36, CHF: 0.86, CNY: 7.18, INR: 83.9, MXN: 18.5, BRL: 5.48, KRW: 1340 },
  "2024-09": { EUR: 0.90, GBP: 0.76, JPY: 143.2, AUD: 1.47, CAD: 1.35, CHF: 0.85, CNY: 7.10, INR: 83.8, MXN: 19.2, BRL: 5.42, KRW: 1330 },
  "2024-10": { EUR: 0.92, GBP: 0.77, JPY: 149.8, AUD: 1.52, CAD: 1.38, CHF: 0.87, CNY: 7.12, INR: 84.1, MXN: 19.8, BRL: 5.68, KRW: 1360 },
  "2024-11": { EUR: 0.95, GBP: 0.79, JPY: 153.5, AUD: 1.55, CAD: 1.40, CHF: 0.88, CNY: 7.23, INR: 84.3, MXN: 20.1, BRL: 5.78, KRW: 1400 },
  "2024-12": { EUR: 0.96, GBP: 0.80, JPY: 156.2, AUD: 1.58, CAD: 1.43, CHF: 0.90, CNY: 7.30, INR: 84.5, MXN: 20.4, BRL: 6.10, KRW: 1450 },
};

const CurrencyHistory = () => {
  const [baseCurrency, setBaseCurrency] = useState("USD");
  const [targetCurrency, setTargetCurrency] = useState("EUR");
  const [amount, setAmount] = useState("100");

  const historicalData = useMemo(() => {
    const months = Object.keys(HISTORICAL_RATES).sort();
    return months.map((month) => {
      const rates = HISTORICAL_RATES[month];
      let rate = 1;
      
      if (baseCurrency === "USD") {
        rate = rates[targetCurrency] || 1;
      } else if (targetCurrency === "USD") {
        rate = 1 / (rates[baseCurrency] || 1);
      } else {
        const baseToUsd = 1 / (rates[baseCurrency] || 1);
        rate = baseToUsd * (rates[targetCurrency] || 1);
      }

      return {
        month,
        rate: rate.toFixed(4),
        converted: (parseFloat(amount || "0") * rate).toFixed(2),
      };
    });
  }, [baseCurrency, targetCurrency, amount]);

  const latestRate = parseFloat(historicalData[historicalData.length - 1]?.rate || "0");
  const previousRate = parseFloat(historicalData[historicalData.length - 2]?.rate || "0");
  const changePercent = previousRate > 0 ? ((latestRate - previousRate) / previousRate) * 100 : 0;

  const faqs = [
    { question: "How accurate is historical exchange rate data?", answer: "This tool uses sample historical data for demonstration. For financial decisions, use official sources like central banks or licensed forex providers." },
    { question: "What affects exchange rates?", answer: "Exchange rates are influenced by interest rates, inflation, political stability, economic performance, trade balances, and market speculation." },
    { question: "Should I use this for trading?", answer: "This tool is for educational and reference purposes. For trading or financial transactions, use real-time data from licensed financial services." },
    { question: "How often do exchange rates change?", answer: "Exchange rates fluctuate constantly during market hours. Major currencies can see hundreds of rate changes per day." },
  ];

  const howItWorks = [
    { step: 1, title: "Select Currencies", description: "Choose base and target currencies for comparison." },
    { step: 2, title: "Enter Amount", description: "Input the amount you want to convert." },
    { step: 3, title: "View History", description: "See monthly exchange rate trends over the past year." },
  ];

  return (
    <>
      <Helmet>
        <title>Currency Exchange History - Historical Rates | Toolnix</title>
        <meta name="description" content="View historical currency exchange rates. Compare currencies over time and analyze exchange rate trends." />
      </Helmet>
      <ToolLayout
        title="Currency Exchange History"
        description="View historical exchange rates between currencies"
        category="Unit Converters"
        categoryPath="/category/converters"
        keywords={["currency history", "exchange rate", "forex", "currency converter", "historical rates"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <div className="space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Base Currency</Label>
              <Select value={baseCurrency} onValueChange={setBaseCurrency}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CURRENCIES.map((c) => (
                    <SelectItem key={c.code} value={c.code}>
                      {c.code} - {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Target Currency</Label>
              <Select value={targetCurrency} onValueChange={setTargetCurrency}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CURRENCIES.map((c) => (
                    <SelectItem key={c.code} value={c.code}>
                      {c.code} - {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Amount</Label>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="0"
                step="0.01"
              />
            </div>
          </div>

          <Card className="bg-secondary/50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Current Rate</p>
                  <p className="text-3xl font-bold">
                    1 {baseCurrency} = {latestRate.toFixed(4)} {targetCurrency}
                  </p>
                </div>
                <div className={`flex items-center gap-2 ${changePercent > 0 ? "text-green-500" : changePercent < 0 ? "text-red-500" : "text-muted-foreground"}`}>
                  {changePercent > 0 ? <TrendingUp className="w-6 h-6" /> : changePercent < 0 ? <TrendingDown className="w-6 h-6" /> : <Minus className="w-6 h-6" />}
                  <span className="font-medium">{changePercent.toFixed(2)}%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Monthly History (2024)
            </h3>
            <div className="border border-border rounded-lg overflow-hidden">
              <div className="grid grid-cols-3 gap-4 p-3 bg-secondary/50 font-medium text-sm border-b border-border">
                <div>Month</div>
                <div className="text-right">Rate</div>
                <div className="text-right">Converted</div>
              </div>
              <div className="max-h-[300px] overflow-y-auto">
                {historicalData.map((data, index) => (
                  <div
                    key={data.month}
                    className="grid grid-cols-3 gap-4 p-3 border-b border-border/50 hover:bg-secondary/30 transition-colors"
                  >
                    <div className="text-sm">{data.month}</div>
                    <div className="text-right font-mono text-sm">{data.rate}</div>
                    <div className="text-right font-mono text-sm text-primary">
                      {data.converted} {targetCurrency}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="text-xs text-muted-foreground text-center">
            Note: This tool uses sample historical data for demonstration purposes. For financial decisions, consult official sources.
          </p>
        </div>
      </ToolLayout>
    </>
  );
};

export default CurrencyHistory;
