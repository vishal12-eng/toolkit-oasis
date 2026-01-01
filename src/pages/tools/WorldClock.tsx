import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Card, CardContent } from "@/components/ui/card";

const timezones = [
  { name: "New York", zone: "America/New_York" },
  { name: "London", zone: "Europe/London" },
  { name: "Paris", zone: "Europe/Paris" },
  { name: "Tokyo", zone: "Asia/Tokyo" },
  { name: "Sydney", zone: "Australia/Sydney" },
  { name: "Dubai", zone: "Asia/Dubai" },
  { name: "Singapore", zone: "Asia/Singapore" },
  { name: "Los Angeles", zone: "America/Los_Angeles" },
];

const WorldClock = () => {
  const [times, setTimes] = useState<Record<string, string>>({});

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const newTimes: Record<string, string> = {};
      timezones.forEach(tz => {
        newTimes[tz.zone] = now.toLocaleTimeString("en-US", { timeZone: tz.zone, hour: "2-digit", minute: "2-digit", second: "2-digit" });
      });
      setTimes(newTimes);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Helmet><title>World Clock | Free Online Tools</title></Helmet>
      <ToolLayout title="World Clock" description="View current time across major cities" category="Utilities" categoryPath="/category/utilities">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {timezones.map(tz => (
            <Card key={tz.zone}><CardContent className="p-4 text-center">
              <div className="text-sm text-muted-foreground">{tz.name}</div>
              <div className="text-2xl font-mono font-bold mt-1">{times[tz.zone] || "--:--:--"}</div>
            </CardContent></Card>
          ))}
        </div>
      </ToolLayout>
    </>
  );
};
export default WorldClock;
