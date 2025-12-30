import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Card, CardContent } from "@/components/ui/card";

const PaperSize = () => {
  const sizes = [
    { name: "A0", mm: "841 × 1189", inches: "33.1 × 46.8" },
    { name: "A1", mm: "594 × 841", inches: "23.4 × 33.1" },
    { name: "A2", mm: "420 × 594", inches: "16.5 × 23.4" },
    { name: "A3", mm: "297 × 420", inches: "11.7 × 16.5" },
    { name: "A4", mm: "210 × 297", inches: "8.3 × 11.7" },
    { name: "A5", mm: "148 × 210", inches: "5.8 × 8.3" },
    { name: "A6", mm: "105 × 148", inches: "4.1 × 5.8" },
    { name: "Letter", mm: "216 × 279", inches: "8.5 × 11" },
    { name: "Legal", mm: "216 × 356", inches: "8.5 × 14" },
    { name: "Tabloid", mm: "279 × 432", inches: "11 × 17" },
  ];

  return (
    <>
      <Helmet><title>Paper Size Reference</title></Helmet>
      <ToolLayout title="Paper Size Reference" description="Common paper sizes in mm and inches" category="Unit Converters" categoryPath="/category/converters">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sizes.map(s => (
            <Card key={s.name}><CardContent className="p-4">
              <p className="font-bold text-lg">{s.name}</p>
              <p className="text-sm text-muted-foreground">{s.mm} mm</p>
              <p className="text-sm text-muted-foreground">{s.inches} in</p>
            </CardContent></Card>
          ))}
        </div>
      </ToolLayout>
    </>
  );
};
export default PaperSize;
