import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle, XCircle } from "lucide-react";

const IbanValidator = () => {
  const [iban, setIban] = useState("");
  const [result, setResult] = useState<{ valid: boolean; country?: string; bankCode?: string; formatted?: string } | null>(null);

  const validateIban = () => {
    const cleaned = iban.replace(/\s/g, "").toUpperCase();
    if (cleaned.length < 15 || cleaned.length > 34) {
      setResult({ valid: false });
      return;
    }
    const countryCode = cleaned.substring(0, 2);
    const countryCodes: Record<string, string> = { DE: "Germany", FR: "France", GB: "United Kingdom", ES: "Spain", IT: "Italy", NL: "Netherlands", BE: "Belgium", AT: "Austria", CH: "Switzerland", PT: "Portugal", IE: "Ireland", FI: "Finland", SE: "Sweden", NO: "Norway", DK: "Denmark", PL: "Poland", CZ: "Czech Republic", HU: "Hungary", RO: "Romania", BG: "Bulgaria", HR: "Croatia", US: "United States", CA: "Canada" };
    const rearranged = cleaned.substring(4) + cleaned.substring(0, 4);
    const numericStr = rearranged.split("").map(c => { const code = c.charCodeAt(0); return code >= 65 && code <= 90 ? (code - 55).toString() : c; }).join("");
    let remainder = "";
    for (const digit of numericStr) { remainder = (parseInt(remainder + digit) % 97).toString(); }
    const valid = parseInt(remainder) === 1;
    const formatted = cleaned.match(/.{1,4}/g)?.join(" ") || cleaned;
    setResult({ valid, country: countryCodes[countryCode] || countryCode, bankCode: cleaned.substring(4, 8), formatted });
  };

  return (
    <ToolLayout title="IBAN Validator" description="Validate International Bank Account Numbers and extract bank details" category="Math & Calculators" categoryPath="/category/math" keywords={["iban validator", "bank account", "international banking", "swift"]} faqs={[
      { question: "What is an IBAN?", answer: "An IBAN (International Bank Account Number) is an internationally agreed-upon system for identifying bank accounts across national borders. It contains up to 34 alphanumeric characters including a country code, check digits, and a basic bank account number." },
      { question: "How does IBAN validation work?", answer: "IBAN validation uses a modular arithmetic check (MOD 97). The country code and check digits are moved to the end of the number, letters are converted to numbers, and the result must be divisible by 97 with remainder 1." },
      { question: "Which countries use IBAN?", answer: "Over 80 countries use IBAN, including all European Union member states, most Middle Eastern countries, and parts of North Africa and the Caribbean. The United States and Canada do not commonly use IBAN." },
      { question: "Is it safe to share my IBAN?", answer: "Sharing your IBAN is generally safe for receiving payments, as it only identifies your account. However, never share it publicly along with other sensitive information like your full name and address." },
      { question: "What's the difference between IBAN and SWIFT?", answer: "IBAN identifies a specific bank account, while SWIFT/BIC identifies a specific bank. For international transfers, you typically need both — SWIFT to route to the right bank and IBAN to identify the account." }
    ]} howItWorks={[
      { step: 1, title: "Enter Your IBAN", description: "Paste or type your full IBAN number in the input field. Spaces are automatically handled." },
      { step: 2, title: "Click Validate", description: "Our tool checks the IBAN using the MOD 97 algorithm, verifies the country code, and extracts bank details." },
      { step: 3, title: "View Results", description: "See whether your IBAN is valid, along with the country, bank code, and formatted version of the number." }
    ]}>
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Enter IBAN</label>
          <div className="flex gap-3">
            <Input value={iban} onChange={(e) => setIban(e.target.value)} placeholder="e.g. DE89 3704 0044 0532 0130 00" className="font-mono text-lg tracking-wider" />
            <Button onClick={validateIban} className="btn-primary whitespace-nowrap">Validate</Button>
          </div>
        </div>
        {result && (
          <div className={`p-6 rounded-xl border-2 ${result.valid ? "border-green-500/30 bg-green-500/5" : "border-destructive/30 bg-destructive/5"}`}>
            <div className="flex items-center gap-3 mb-4">
              {result.valid ? <CheckCircle className="w-8 h-8 text-green-500" /> : <XCircle className="w-8 h-8 text-destructive" />}
              <span className="text-xl font-bold">{result.valid ? "Valid IBAN" : "Invalid IBAN"}</span>
            </div>
            {result.valid && (
              <div className="grid sm:grid-cols-3 gap-4 mt-4">
                <div className="p-3 rounded-lg bg-secondary/50"><span className="text-xs text-muted-foreground block">Country</span><span className="font-semibold">{result.country}</span></div>
                <div className="p-3 rounded-lg bg-secondary/50"><span className="text-xs text-muted-foreground block">Bank Code</span><span className="font-mono font-semibold">{result.bankCode}</span></div>
                <div className="p-3 rounded-lg bg-secondary/50"><span className="text-xs text-muted-foreground block">Formatted</span><span className="font-mono text-sm">{result.formatted}</span></div>
              </div>
            )}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default IbanValidator;
