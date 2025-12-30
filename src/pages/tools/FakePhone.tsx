import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const FakePhone = () => {
  const [phones, setPhones] = useState<string[]>([]);
  const [country, setCountry] = useState("us");

  const formats: Record<string, { code: string; format: () => string }> = {
    us: { code: "+1", format: () => `(${rand(200,999)}) ${rand(200,999)}-${rand(1000,9999)}` },
    uk: { code: "+44", format: () => `${rand(7000,7999)} ${rand(100,999)} ${rand(1000,9999)}` },
    de: { code: "+49", format: () => `${rand(150,179)} ${rand(1000000,9999999)}` },
    fr: { code: "+33", format: () => `${rand(6,7)} ${rand(10,99)} ${rand(10,99)} ${rand(10,99)} ${rand(10,99)}` },
    in: { code: "+91", format: () => `${rand(7000,9999)} ${rand(100,999)} ${rand(1000,9999)}` },
  };

  function rand(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min; }

  const generate = () => {
    const f = formats[country];
    setPhones(Array.from({ length: 10 }, () => `${f.code} ${f.format()}`));
  };

  return (
    <>
      <Helmet><title>Fake Phone Generator</title></Helmet>
      <ToolLayout title="Fake Phone Generator" description="Generate fake phone numbers for testing" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <div className="flex gap-4 items-end">
            <div className="flex-1"><Label>Country</Label>
              <Select value={country} onValueChange={setCountry}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="us">United States (+1)</SelectItem>
                  <SelectItem value="uk">United Kingdom (+44)</SelectItem>
                  <SelectItem value="de">Germany (+49)</SelectItem>
                  <SelectItem value="fr">France (+33)</SelectItem>
                  <SelectItem value="in">India (+91)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={generate}><RefreshCw className="h-4 w-4 mr-2" />Generate</Button>
          </div>
          {phones.length > 0 && (
            <Card><CardContent className="p-4">
              <div className="grid sm:grid-cols-2 gap-2">
                {phones.map((phone, i) => (
                  <div key={i} className="flex items-center justify-between bg-muted p-2 rounded font-mono text-sm cursor-pointer" onClick={() => { navigator.clipboard.writeText(phone); toast.success("Copied!"); }}>
                    <span>{phone}</span><Copy className="h-3 w-3" />
                  </div>
                ))}
              </div>
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default FakePhone;
