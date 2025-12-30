import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ClothingSize = () => {
  const [size, setSize] = useState("M");
  const [type, setType] = useState("tops");

  const sizeCharts = {
    tops: { XS: { us: "0-2", uk: "4-6", eu: "32-34" }, S: { us: "4-6", uk: "8-10", eu: "36-38" }, M: { us: "8-10", uk: "12-14", eu: "40-42" }, L: { us: "12-14", uk: "16-18", eu: "44-46" }, XL: { us: "16-18", uk: "20-22", eu: "48-50" } },
    pants: { XS: { us: "24-25", uk: "6-8", eu: "32-34" }, S: { us: "26-27", uk: "8-10", eu: "34-36" }, M: { us: "28-29", uk: "10-12", eu: "38-40" }, L: { us: "30-32", uk: "14-16", eu: "42-44" }, XL: { us: "34-36", uk: "18-20", eu: "46-48" } },
  };

  const current = sizeCharts[type as keyof typeof sizeCharts][size as keyof typeof sizeCharts.tops];

  return (
    <>
      <Helmet><title>Clothing Size Converter</title></Helmet>
      <ToolLayout title="Clothing Size Converter" description="Convert clothing sizes between regions" category="Unit Converters" categoryPath="/category/converters">
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><Label>Size</Label>
              <Select value={size} onValueChange={setSize}><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{["XS", "S", "M", "L", "XL"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label>Type</Label>
              <Select value={type} onValueChange={setType}><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="tops">Tops</SelectItem><SelectItem value="pants">Pants</SelectItem></SelectContent>
              </Select>
            </div>
          </div>
          {current && (
            <div className="grid grid-cols-3 gap-4">
              {Object.entries(current).map(([region, val]) => (
                <Card key={region}><CardContent className="p-4 text-center"><p className="text-muted-foreground uppercase">{region}</p><p className="text-xl font-bold">{val}</p></CardContent></Card>
              ))}
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default ClothingSize;
