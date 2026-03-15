import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Play, Pause, RotateCcw } from "lucide-react";

const CountdownTimer = () => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(5);
  const [seconds, setSeconds] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isRunning && totalSeconds > 0) {
      interval = setInterval(() => setTotalSeconds(prev => prev - 1), 1000);
    } else if (totalSeconds === 0 && isRunning) {
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, totalSeconds]);

  const start = () => {
    if (!isRunning && totalSeconds === 0) {
      setTotalSeconds(hours * 3600 + minutes * 60 + seconds);
    }
    setIsRunning(true);
  };

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <Helmet><title>Countdown Timer | Free Online Tools</title></Helmet>
      <ToolLayout title="Countdown Timer" description="Set a countdown timer" category="Utilities" categoryPath="/category/utilities">
        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <div><Label>Hours</Label><Input type="number" min={0} value={hours} onChange={e => setHours(+e.target.value)} /></div>
            <div><Label>Minutes</Label><Input type="number" min={0} max={59} value={minutes} onChange={e => setMinutes(+e.target.value)} /></div>
            <div><Label>Seconds</Label><Input type="number" min={0} max={59} value={seconds} onChange={e => setSeconds(+e.target.value)} /></div>
          </div>
          <div className="flex gap-2">
            <Button onClick={isRunning ? () => setIsRunning(false) : start}>{isRunning ? <><Pause className="h-4 w-4 mr-2" />Pause</> : <><Play className="h-4 w-4 mr-2" />Start</>}</Button>
            <Button variant="outline" onClick={() => { setIsRunning(false); setTotalSeconds(0); }}><RotateCcw className="h-4 w-4 mr-2" />Reset</Button>
          </div>
          <Card><CardContent className="p-8 text-center"><span className="text-6xl font-mono font-bold">{formatTime(totalSeconds)}</span></CardContent></Card>
        </div>
      </ToolLayout>
    </>
  );
};
export default CountdownTimer;
