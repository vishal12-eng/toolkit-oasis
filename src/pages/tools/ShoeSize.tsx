import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ShoeSize = () => {
  const [size, setSize] = useState("");
  const [system, setSystem] = useState("us");

  const convert = () => {
    const s = parseFloat(size);
    if (isNaN(s)) return null;
    
    let us = s;
    if (system === "uk") us = s + 0.5;
    else if (system === "eu") us = (s - 31) / 1.5;
    else if (system === "cm") us = (s - 21.5) / 0.847;

    return {
      us: us.toFixed(1),
      uk: (us - 0.5).toFixed(1),
      eu: (us * 1.5 + 31).toFixed(1),
      cm: (us * 0.847 + 21.5).toFixed(1),
    };
  };

  const result = convert();

  return (
    <>
      <Helmet><title>Shoe Size Converter</title></Helmet>
      <ToolLayout title="Shoe Size Converter" description="Convert shoe sizes between regions" category="Unit Converters" categoryPath="/category/converters">
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><Label>Size</Label><Input type="number" step="0.5" value={size} onChange={(e) => setSize(e.target.value)} /></div>
            <div><Label>System</Label>
              <Select value={system} onValueChange={setSystem}><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="us">US</SelectItem>
                  <SelectItem value="uk">UK</SelectItem>
                  <SelectItem value="eu">EU</SelectItem>
                  <SelectItem value="cm">CM</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {result && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {Object.entries(result).map(([k, v]) => (
                <Card key={k}><CardContent className="p-4 text-center"><p className="text-muted-foreground uppercase">{k}</p><p className="text-2xl font-bold">{v}</p></CardContent></Card>
              ))}
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default ShoeSize;
