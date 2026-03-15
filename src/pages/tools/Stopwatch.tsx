import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Pause, RotateCcw, Flag } from "lucide-react";

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isRunning) {
      interval = setInterval(() => setTime(prev => prev + 10), 10);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (ms: number) => {
    const min = Math.floor(ms / 60000);
    const sec = Math.floor((ms % 60000) / 1000);
    const centi = Math.floor((ms % 1000) / 10);
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}.${centi.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <Helmet><title>Stopwatch | Free Online Tools</title></Helmet>
      <ToolLayout title="Stopwatch" description="Precise stopwatch with lap times" category="Utilities" categoryPath="/category/utilities">
        <div className="space-y-6">
          <Card><CardContent className="p-8 text-center"><span className="text-6xl font-mono font-bold">{formatTime(time)}</span></CardContent></Card>
          <div className="flex gap-2 justify-center">
            <Button onClick={() => setIsRunning(!isRunning)}>{isRunning ? <><Pause className="h-4 w-4 mr-2" />Pause</> : <><Play className="h-4 w-4 mr-2" />Start</>}</Button>
            <Button variant="outline" onClick={() => setLaps([...laps, time])} disabled={!isRunning}><Flag className="h-4 w-4 mr-2" />Lap</Button>
            <Button variant="outline" onClick={() => { setIsRunning(false); setTime(0); setLaps([]); }}><RotateCcw className="h-4 w-4 mr-2" />Reset</Button>
          </div>
          {laps.length > 0 && (
            <Card><CardContent className="p-4">
              <h3 className="font-semibold mb-2">Laps</h3>
              <div className="space-y-1">{laps.map((lap, i) => <div key={i} className="flex justify-between"><span>Lap {i + 1}</span><span className="font-mono">{formatTime(lap)}</span></div>)}</div>
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default Stopwatch;
