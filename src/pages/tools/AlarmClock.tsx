import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Bell, Trash2 } from "lucide-react";

const AlarmClock = () => {
  const [alarmTime, setAlarmTime] = useState("");
  const [alarms, setAlarms] = useState<string[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      const timeStr = now.toTimeString().slice(0, 5);
      if (alarms.includes(timeStr)) {
        toast.success(`⏰ Alarm! It's ${timeStr}`);
        setAlarms(prev => prev.filter(a => a !== timeStr));
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [alarms]);

  const addAlarm = () => {
    if (alarmTime && !alarms.includes(alarmTime)) {
      setAlarms([...alarms, alarmTime]);
      setAlarmTime("");
      toast.success("Alarm set!");
    }
  };

  return (
    <>
      <Helmet><title>Alarm Clock | Free Online Tools</title></Helmet>
      <ToolLayout title="Alarm Clock" description="Set alarms for specific times" category="Utilities" categoryPath="/category/utilities">
        <div className="space-y-6">
          <Card><CardContent className="p-8 text-center">
            <div className="text-5xl font-mono font-bold">{currentTime.toLocaleTimeString()}</div>
          </CardContent></Card>
          <div className="flex gap-2">
            <div className="flex-1"><Label>Set Alarm</Label><Input type="time" value={alarmTime} onChange={e => setAlarmTime(e.target.value)} /></div>
            <Button className="mt-6" onClick={addAlarm}><Bell className="h-4 w-4 mr-2" />Add Alarm</Button>
          </div>
          {alarms.length > 0 && (
            <Card><CardContent className="p-4">
              <h3 className="font-semibold mb-2">Active Alarms</h3>
              <div className="space-y-2">{alarms.map(a => (
                <div key={a} className="flex justify-between items-center bg-muted p-2 rounded">
                  <span className="font-mono">{a}</span>
                  <Button variant="ghost" size="sm" onClick={() => setAlarms(alarms.filter(x => x !== a))}><Trash2 className="h-4 w-4" /></Button>
                </div>
              ))}</div>
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default AlarmClock;
