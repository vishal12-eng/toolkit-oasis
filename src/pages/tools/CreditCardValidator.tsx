import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, XCircle, CreditCard } from "lucide-react";

const CreditCardValidator = () => {
  const [card, setCard] = useState("");

  const digits = card.replace(/\D/g, '');

  const getCardType = (num: string) => {
    if (/^4/.test(num)) return "Visa";
    if (/^5[1-5]/.test(num)) return "MasterCard";
    if (/^3[47]/.test(num)) return "American Express";
    if (/^6(?:011|5)/.test(num)) return "Discover";
    if (/^35/.test(num)) return "JCB";
    return "Unknown";
  };

  const luhnCheck = (num: string) => {
    let sum = 0;
    let isEven = false;
    for (let i = num.length - 1; i >= 0; i--) {
      let digit = parseInt(num[i], 10);
      if (isEven) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      isEven = !isEven;
    }
    return sum % 10 === 0;
  };

  const isValid = digits.length >= 13 && digits.length <= 19 && luhnCheck(digits);
  const cardType = getCardType(digits);

  return (
    <>
      <Helmet><title>Credit Card Validator | Free Online Tools</title></Helmet>
      <ToolLayout title="Credit Card Validator" description="Validate credit card numbers using Luhn algorithm" category="Utilities" categoryPath="/category/utilities">
        <div className="space-y-6">
          <div><Label>Enter Credit Card Number</Label><Input type="text" value={card} onChange={e => setCard(e.target.value)} placeholder="4111 1111 1111 1111" maxLength={19} /></div>
          {digits.length > 0 && (
            <>
              <Card className={isValid ? "border-green-500" : "border-red-500"}><CardContent className="p-6 text-center">
                <CreditCard className="h-12 w-12 mx-auto mb-2" />
                <div className="text-xl font-bold mb-1">{cardType}</div>
                <div className="flex items-center justify-center gap-2">{isValid ? <><CheckCircle className="h-5 w-5 text-green-500" />Valid</> : <><XCircle className="h-5 w-5 text-red-500" />Invalid</>}</div>
              </CardContent></Card>
              <Card><CardContent className="p-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><span className="text-muted-foreground">Digits:</span> {digits.length}</div>
                  <div><span className="text-muted-foreground">Luhn Check:</span> {luhnCheck(digits) ? "Pass" : "Fail"}</div>
                </div>
              </CardContent></Card>
            </>
          )}
          <div className="text-sm text-muted-foreground">Note: This only validates the format and checksum, not if the card actually exists.</div>
        </div>
      </ToolLayout>
    </>
  );
};
export default CreditCardValidator;
