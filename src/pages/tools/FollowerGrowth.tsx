import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const FollowerGrowth = () => {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [days, setDays] = useState("30");

  const s = parseFloat(start), e = parseFloat(end), d = parseFloat(days);
  const growth = !isNaN(s) && !isNaN(e) && s > 0 ? ((e - s) / s * 100).toFixed(2) : null;
  const dailyGrowth = !isNaN(s) && !isNaN(e) && !isNaN(d) && d > 0 ? ((e - s) / d).toFixed(1) : null;
  const monthlyProjection = dailyGrowth ? (parseFloat(dailyGrowth) * 30).toFixed(0) : null;

  return (
    <>
      <Helmet><title>Follower Growth Calculator</title></Helmet>
      <ToolLayout title="Follower Growth Calculator" description="Calculate follower growth rate" category="Social Media Tools" categoryPath="/category/social">
        <div className="space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <div><Label>Starting Followers</Label><Input type="number" value={start} onChange={(e) => setStart(e.target.value)} /></div>
            <div><Label>Current Followers</Label><Input type="number" value={end} onChange={(e) => setEnd(e.target.value)} /></div>
            <div><Label>Time Period (days)</Label><Input type="number" value={days} onChange={(e) => setDays(e.target.value)} /></div>
          </div>
          
          {growth && (
            <div className="grid sm:grid-cols-3 gap-4">
              <Card><CardContent className="p-4 text-center"><p className="text-muted-foreground">Growth Rate</p><p className="text-2xl font-bold text-primary">{growth}%</p></CardContent></Card>
              <Card><CardContent className="p-4 text-center"><p className="text-muted-foreground">Daily Average</p><p className="text-2xl font-bold">+{dailyGrowth}</p></CardContent></Card>
              <Card><CardContent className="p-4 text-center"><p className="text-muted-foreground">Monthly Projection</p><p className="text-2xl font-bold">+{monthlyProjection}</p></CardContent></Card>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default FollowerGrowth;
