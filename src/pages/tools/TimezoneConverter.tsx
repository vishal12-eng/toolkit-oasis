import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const TimezoneConverter = () => {
  const [time, setTime] = useState("");
  const [fromTz, setFromTz] = useState("UTC");

  const timezones = [
    { id: "UTC", name: "UTC", offset: 0 },
    { id: "EST", name: "Eastern (EST)", offset: -5 },
    { id: "EDT", name: "Eastern Daylight (EDT)", offset: -4 },
    { id: "CST", name: "Central (CST)", offset: -6 },
    { id: "CDT", name: "Central Daylight (CDT)", offset: -5 },
    { id: "MST", name: "Mountain (MST)", offset: -7 },
    { id: "PST", name: "Pacific (PST)", offset: -8 },
    { id: "PDT", name: "Pacific Daylight (PDT)", offset: -7 },
    { id: "GMT", name: "GMT", offset: 0 },
    { id: "CET", name: "Central European (CET)", offset: 1 },
    { id: "CEST", name: "Central European Summer (CEST)", offset: 2 },
    { id: "IST", name: "India (IST)", offset: 5.5 },
    { id: "JST", name: "Japan (JST)", offset: 9 },
    { id: "AEST", name: "Australia Eastern (AEST)", offset: 10 },
    { id: "NZST", name: "New Zealand (NZST)", offset: 12 },
  ];

  const convertTime = (toTzId: string) => {
    if (!time) return "--:--";
    
    const [hours, minutes] = time.split(":").map(Number);
    if (isNaN(hours) || isNaN(minutes)) return "--:--";

    const fromOffset = timezones.find(tz => tz.id === fromTz)?.offset || 0;
    const toOffset = timezones.find(tz => tz.id === toTzId)?.offset || 0;
    
    const totalMinutes = hours * 60 + minutes;
    const utcMinutes = totalMinutes - (fromOffset * 60);
    let targetMinutes = utcMinutes + (toOffset * 60);
    
    // Handle day overflow
    if (targetMinutes < 0) targetMinutes += 24 * 60;
    if (targetMinutes >= 24 * 60) targetMinutes -= 24 * 60;
    
    const targetHours = Math.floor(targetMinutes / 60);
    const targetMins = Math.round(targetMinutes % 60);
    
    return `${targetHours.toString().padStart(2, '0')}:${targetMins.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <Helmet>
        <title>Timezone Converter - Convert Time Between Timezones</title>
        <meta name="description" content="Convert time between different timezones. Quick timezone conversion tool." />
      </Helmet>
      <ToolLayout
        title="Timezone Converter"
        description="Convert time between different timezones"
        category="Unit Converters"
        categoryPath="/category/converters"
      >
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="time">Time</Label>
              <Input
                id="time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="from">From Timezone</Label>
              <Select value={fromTz} onValueChange={setFromTz}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {timezones.map((tz) => (
                    <SelectItem key={tz.id} value={tz.id}>{tz.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Card>
            <CardContent className="p-4">
              <Label className="mb-4 block">Converted Times</Label>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {timezones.map((tz) => (
                  <div key={tz.id} className="bg-muted p-3 rounded-lg">
                    <p className="text-sm text-muted-foreground">{tz.name}</p>
                    <p className="text-xl font-mono font-bold">{convertTime(tz.id)}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default TimezoneConverter;
