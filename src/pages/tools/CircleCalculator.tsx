import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const CircleCalculator = () => {
  const [radius, setRadius] = useState("");
  const r = parseFloat(radius);
  const area = !isNaN(r) ? (Math.PI * r * r).toFixed(4) : null;
  const circumference = !isNaN(r) ? (2 * Math.PI * r).toFixed(4) : null;
  const diameter = !isNaN(r) ? (2 * r).toFixed(4) : null;

  return (
    <>
      <Helmet><title>Circle Calculator</title></Helmet>
      <ToolLayout title="Circle Calculator" description="Calculate circle properties" category="Math & Calculators" categoryPath="/category/math">
        <div className="space-y-6">
          <div><Label>Radius</Label><Input type="number" min="0" value={radius} onChange={(e) => setRadius(e.target.value)} /></div>
          {area && <div className="grid sm:grid-cols-3 gap-4">{[["Area", area], ["Circumference", circumference], ["Diameter", diameter]].map(([label, val]) => <Card key={label as string}><CardContent className="p-4 text-center"><p className="text-muted-foreground">{label}</p><p className="text-2xl font-bold">{val}</p></CardContent></Card>)}</div>}
        </div>
      </ToolLayout>
    </>
  );
};
export default CircleCalculator;
