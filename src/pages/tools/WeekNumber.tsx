import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const WeekNumber = () => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const getWeekNumber = (d: Date) => {
    const onejan = new Date(d.getFullYear(), 0, 1);
    const days = Math.floor((d.getTime() - onejan.getTime()) / (24 * 60 * 60 * 1000));
    return Math.ceil((d.getDay() + 1 + days) / 7);
  };

  const selectedDate = new Date(date);
  const weekNum = getWeekNumber(selectedDate);
  const dayOfYear = Math.floor((selectedDate.getTime() - new Date(selectedDate.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  const quarter = Math.ceil((selectedDate.getMonth() + 1) / 3);

  return (
    <>
      <Helmet><title>Week Number Calculator | Free Online Tools</title></Helmet>
      <ToolLayout title="Week Number Calculator" description="Find the week number for any date" category="Utilities" categoryPath="/category/utilities">
        <div className="space-y-6">
          <div><Label>Select Date</Label><Input type="date" value={date} onChange={e => setDate(e.target.value)} /></div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card><CardContent className="p-4 text-center"><div className="text-3xl font-bold">{weekNum}</div><div className="text-sm text-muted-foreground">Week Number</div></CardContent></Card>
            <Card><CardContent className="p-4 text-center"><div className="text-3xl font-bold">{dayOfYear}</div><div className="text-sm text-muted-foreground">Day of Year</div></CardContent></Card>
            <Card><CardContent className="p-4 text-center"><div className="text-3xl font-bold">Q{quarter}</div><div className="text-sm text-muted-foreground">Quarter</div></CardContent></Card>
            <Card><CardContent className="p-4 text-center"><div className="text-3xl font-bold">{selectedDate.toLocaleDateString('en', { weekday: 'short' })}</div><div className="text-sm text-muted-foreground">Day of Week</div></CardContent></Card>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};
export default WeekNumber;
