import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const PhoneFormatter = () => {
  const [phone, setPhone] = useState("");

  const digits = phone.replace(/\D/g, '');
  
  const formats = [
    { label: "US Standard", format: digits.length >= 10 ? `(${digits.slice(0,3)}) ${digits.slice(3,6)}-${digits.slice(6,10)}` : "" },
    { label: "International", format: digits.length >= 10 ? `+1 ${digits.slice(0,3)} ${digits.slice(3,6)} ${digits.slice(6,10)}` : "" },
    { label: "Dashes", format: digits.length >= 10 ? `${digits.slice(0,3)}-${digits.slice(3,6)}-${digits.slice(6,10)}` : "" },
    { label: "Dots", format: digits.length >= 10 ? `${digits.slice(0,3)}.${digits.slice(3,6)}.${digits.slice(6,10)}` : "" },
    { label: "Spaces", format: digits.length >= 10 ? `${digits.slice(0,3)} ${digits.slice(3,6)} ${digits.slice(6,10)}` : "" },
    { label: "Plain", format: digits },
  ];

  return (
    <>
      <Helmet><title>Phone Number Formatter | Free Online Tools</title></Helmet>
      <ToolLayout title="Phone Number Formatter" description="Format phone numbers in various styles" category="Utilities" categoryPath="/category/utilities">
        <div className="space-y-6">
          <div><Label>Enter Phone Number</Label><Input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="1234567890" /></div>
          {digits.length > 0 && (
            <Card><CardContent className="p-4 space-y-3">
              {formats.map((f, i) => f.format && (
                <div key={i} className="flex justify-between items-center bg-muted p-3 rounded">
                  <div><div className="text-sm text-muted-foreground">{f.label}</div><div className="font-mono">{f.format}</div></div>
                  <Button variant="ghost" size="sm" onClick={() => { navigator.clipboard.writeText(f.format); toast.success("Copied!"); }}><Copy className="h-4 w-4" /></Button>
                </div>
              ))}
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default PhoneFormatter;
