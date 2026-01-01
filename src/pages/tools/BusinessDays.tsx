import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const BusinessDays = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const calculate = () => {
    if (!startDate || !endDate) return null;
    let count = 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const current = new Date(start);
    while (current <= end) {
      const day = current.getDay();
      if (day !== 0 && day !== 6) count++;
      current.setDate(current.getDate() + 1);
    }
    return count;
  };

  const businessDays = calculate();
  const totalDays = startDate && endDate ? Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24)) + 1 : 0;

  return (
    <>
      <Helmet><title>Business Days Calculator | Free Online Tools</title></Helmet>
      <ToolLayout title="Business Days Calculator" description="Count business days between two dates" category="Utilities" categoryPath="/category/utilities">
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div><Label>Start Date</Label><Input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} /></div>
            <div><Label>End Date</Label><Input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} /></div>
          </div>
          {businessDays !== null && (
            <div className="grid grid-cols-3 gap-4">
              <Card><CardContent className="p-4 text-center"><div className="text-3xl font-bold">{businessDays}</div><div className="text-sm text-muted-foreground">Business Days</div></CardContent></Card>
              <Card><CardContent className="p-4 text-center"><div className="text-3xl font-bold">{totalDays - businessDays}</div><div className="text-sm text-muted-foreground">Weekend Days</div></CardContent></Card>
              <Card><CardContent className="p-4 text-center"><div className="text-3xl font-bold">{totalDays}</div><div className="text-sm text-muted-foreground">Total Days</div></CardContent></Card>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default BusinessDays;
