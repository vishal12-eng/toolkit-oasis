import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, XCircle } from "lucide-react";

const LeapYearChecker = () => {
  const [year, setYear] = useState(new Date().getFullYear());

  const isLeapYear = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  const leap = isLeapYear(year);

  const nextLeap = () => {
    let y = year + 1;
    while (!isLeapYear(y)) y++;
    return y;
  };

  const prevLeap = () => {
    let y = year - 1;
    while (!isLeapYear(y)) y--;
    return y;
  };

  return (
    <>
      <Helmet><title>Leap Year Checker | Free Online Tools</title></Helmet>
      <ToolLayout title="Leap Year Checker" description="Check if a year is a leap year" category="Utilities" categoryPath="/category/utilities">
        <div className="space-y-6">
          <div><Label>Enter Year</Label><Input type="number" value={year} onChange={e => setYear(+e.target.value)} min={1} /></div>
          <Card className={leap ? "border-green-500" : "border-red-500"}><CardContent className="p-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">{leap ? <CheckCircle className="h-8 w-8 text-green-500" /> : <XCircle className="h-8 w-8 text-red-500" />}</div>
            <div className="text-2xl font-bold">{year} is {leap ? "" : "NOT "}a Leap Year</div>
            <div className="text-muted-foreground mt-2">{leap ? "February has 29 days" : "February has 28 days"}</div>
          </CardContent></Card>
          <div className="grid grid-cols-2 gap-4">
            <Card><CardContent className="p-4 text-center"><div className="text-sm text-muted-foreground">Previous Leap Year</div><div className="text-2xl font-bold">{prevLeap()}</div></CardContent></Card>
            <Card><CardContent className="p-4 text-center"><div className="text-sm text-muted-foreground">Next Leap Year</div><div className="text-2xl font-bold">{nextLeap()}</div></CardContent></Card>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};
export default LeapYearChecker;
