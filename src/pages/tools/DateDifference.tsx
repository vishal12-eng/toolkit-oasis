import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const DateDifference = () => {
  const [date1, setDate1] = useState("");
  const [date2, setDate2] = useState("");

  const calculate = () => {
    if (!date1 || !date2) return null;
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffMs = Math.abs(d2.getTime() - d1.getTime());
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30.44);
    const years = Math.floor(days / 365.25);
    return { days, weeks, months, years, hours: Math.floor(diffMs / (1000 * 60 * 60)), minutes: Math.floor(diffMs / (1000 * 60)) };
  };

  const result = calculate();

  return (
    <>
      <Helmet><title>Date Difference Calculator | Free Online Tools</title></Helmet>
      <ToolLayout title="Date Difference Calculator" description="Calculate the difference between two dates" category="Utilities" categoryPath="/category/utilities">
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div><Label>Start Date</Label><Input type="date" value={date1} onChange={e => setDate1(e.target.value)} /></div>
            <div><Label>End Date</Label><Input type="date" value={date2} onChange={e => setDate2(e.target.value)} /></div>
          </div>
          {result && (
            <Card><CardContent className="p-4 grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="text-center"><div className="text-3xl font-bold">{result.days}</div><div className="text-sm text-muted-foreground">Days</div></div>
              <div className="text-center"><div className="text-3xl font-bold">{result.weeks}</div><div className="text-sm text-muted-foreground">Weeks</div></div>
              <div className="text-center"><div className="text-3xl font-bold">{result.months}</div><div className="text-sm text-muted-foreground">Months</div></div>
              <div className="text-center"><div className="text-3xl font-bold">{result.years}</div><div className="text-sm text-muted-foreground">Years</div></div>
              <div className="text-center"><div className="text-3xl font-bold">{result.hours.toLocaleString()}</div><div className="text-sm text-muted-foreground">Hours</div></div>
              <div className="text-center"><div className="text-3xl font-bold">{result.minutes.toLocaleString()}</div><div className="text-sm text-muted-foreground">Minutes</div></div>
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default DateDifference;
