import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Play, Pause, RotateCcw, Coffee, Briefcase } from "lucide-react";

const PomodoroTimer = () => {
  const [seconds, setSeconds] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<"work" | "break">("work");

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isRunning && seconds > 0) {
      interval = setInterval(() => setSeconds(prev => prev - 1), 1000);
    } else if (seconds === 0 && isRunning) {
      setIsRunning(false);
      toast.success(mode === "work" ? "Time for a break!" : "Back to work!");
      setMode(mode === "work" ? "break" : "work");
      setSeconds(mode === "work" ? 5 * 60 : 25 * 60);
    }
    return () => clearInterval(interval);
  }, [isRunning, seconds, mode]);

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  return (
    <>
      <Helmet><title>Pomodoro Timer | Free Online Tools</title></Helmet>
      <ToolLayout title="Pomodoro Timer" description="Focus timer with work and break intervals" category="Utilities" categoryPath="/category/utilities">
        <div className="space-y-6">
          <Card className={mode === "work" ? "border-primary" : "border-green-500"}><CardContent className="p-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">{mode === "work" ? <Briefcase className="h-6 w-6" /> : <Coffee className="h-6 w-6" />}<span className="text-xl font-semibold capitalize">{mode} Time</span></div>
            <span className="text-6xl font-mono font-bold">{formatTime(seconds)}</span>
          </CardContent></Card>
          <div className="flex gap-2 justify-center">
            <Button onClick={() => setIsRunning(!isRunning)}>{isRunning ? <><Pause className="h-4 w-4 mr-2" />Pause</> : <><Play className="h-4 w-4 mr-2" />Start</>}</Button>
            <Button variant="outline" onClick={() => { setIsRunning(false); setSeconds(mode === "work" ? 25 * 60 : 5 * 60); }}><RotateCcw className="h-4 w-4 mr-2" />Reset</Button>
          </div>
          <div className="flex gap-2 justify-center">
            <Button variant={mode === "work" ? "default" : "outline"} onClick={() => { setMode("work"); setSeconds(25 * 60); setIsRunning(false); }}>Work (25 min)</Button>
            <Button variant={mode === "break" ? "default" : "outline"} onClick={() => { setMode("break"); setSeconds(5 * 60); setIsRunning(false); }}>Break (5 min)</Button>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};
export default PomodoroTimer;
