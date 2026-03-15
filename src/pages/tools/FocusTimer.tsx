import { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { toast } from "sonner";
import { Play, Pause, RotateCcw, Coffee, Brain, BarChart3 } from "lucide-react";

type TimerMode = "focus" | "shortBreak" | "longBreak";

const FocusTimer = () => {
  const [focusDuration, setFocusDuration] = useState(25);
  const [shortBreakDuration, setShortBreakDuration] = useState(5);
  const [longBreakDuration, setLongBreakDuration] = useState(15);
  const [sessionsUntilLongBreak, setSessionsUntilLongBreak] = useState(4);

  const [mode, setMode] = useState<TimerMode>("focus");
  const [timeLeft, setTimeLeft] = useState(focusDuration * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(0);
  const [totalFocusTime, setTotalFocusTime] = useState(0);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const getDuration = (m: TimerMode) => {
    switch (m) {
      case "focus": return focusDuration * 60;
      case "shortBreak": return shortBreakDuration * 60;
      case "longBreak": return longBreakDuration * 60;
    }
  };

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            handleTimerComplete();
            return 0;
          }
          if (mode === "focus") {
            setTotalFocusTime((prev) => prev + 1);
          }
          return t - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, mode]);

  const handleTimerComplete = () => {
    setIsRunning(false);
    if (intervalRef.current) clearInterval(intervalRef.current);

    if (mode === "focus") {
      const newSessions = completedSessions + 1;
      setCompletedSessions(newSessions);
      toast.success("Focus session complete! Time for a break.");

      if (newSessions % sessionsUntilLongBreak === 0) {
        setMode("longBreak");
        setTimeLeft(longBreakDuration * 60);
      } else {
        setMode("shortBreak");
        setTimeLeft(shortBreakDuration * 60);
      }
    } else {
      toast.success("Break over! Ready for another focus session?");
      setMode("focus");
      setTimeLeft(focusDuration * 60);
    }
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    setTimeLeft(getDuration(mode));
  };

  const switchMode = (newMode: TimerMode) => {
    setIsRunning(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    setMode(newMode);
    setTimeLeft(getDuration(newMode));
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const progress = ((getDuration(mode) - timeLeft) / getDuration(mode)) * 100;

  const faqs = [
    { question: "What is the Pomodoro Technique?", answer: "The Pomodoro Technique is a time management method using focused work sessions (typically 25 minutes) followed by short breaks. After several sessions, you take a longer break." },
    { question: "Why 25 minutes for focus sessions?", answer: "25 minutes is the traditional Pomodoro length—long enough for deep work but short enough to maintain focus. You can customize this to fit your needs." },
    { question: "How many sessions should I complete per day?", answer: "Most people aim for 8-12 Pomodoros (4-6 hours of focused work) per day. Start with 4-6 and adjust based on your energy and tasks." },
    { question: "What should I do during breaks?", answer: "Step away from your screen. Stretch, walk, hydrate, or do something relaxing. Avoid checking emails or social media during short breaks." },
  ];

  const howItWorks = [
    { step: 1, title: "Set Timer", description: "Customize focus and break durations to your preference." },
    { step: 2, title: "Focus", description: "Work on one task without distractions until the timer rings." },
    { step: 3, title: "Take Breaks", description: "Rest during breaks to recharge for the next session." },
  ];

  return (
    <>
      <Helmet>
        <title>Pomodoro Focus Timer - Productivity Timer | Toolnix</title>
        <meta name="description" content="Boost productivity with the Pomodoro Technique. Customizable focus timer with session tracking and break reminders." />
      </Helmet>
      <ToolLayout
        title="Pomodoro Focus Timer"
        description="Boost productivity with timed focus sessions and breaks"
        category="Generators"
        categoryPath="/category/generators"
        keywords={["pomodoro timer", "focus timer", "productivity", "time management", "work timer"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <div className="space-y-6">
          <div className="flex justify-center gap-2">
            {[
              { mode: "focus" as TimerMode, label: "Focus", icon: Brain },
              { mode: "shortBreak" as TimerMode, label: "Short Break", icon: Coffee },
              { mode: "longBreak" as TimerMode, label: "Long Break", icon: Coffee },
            ].map(({ mode: m, label, icon: Icon }) => (
              <Button
                key={m}
                variant={mode === m ? "default" : "outline"}
                size="sm"
                onClick={() => switchMode(m)}
                className="gap-2"
              >
                <Icon className="w-4 h-4" />
                {label}
              </Button>
            ))}
          </div>

          <Card className="bg-secondary/50">
            <CardContent className="pt-8 pb-8 text-center">
              <div className="text-7xl md:text-8xl font-mono font-bold mb-6 text-foreground">
                {formatTime(timeLeft)}
              </div>
              <Progress value={progress} className="h-2 mb-6" />
              <div className="flex justify-center gap-4">
                <Button size="lg" onClick={toggleTimer} className="gap-2 min-w-32">
                  {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  {isRunning ? "Pause" : "Start"}
                </Button>
                <Button size="lg" variant="outline" onClick={resetTimer}>
                  <RotateCcw className="w-5 h-5" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid sm:grid-cols-3 gap-4">
            <Card className="bg-secondary/50">
              <CardContent className="pt-4 text-center">
                <BarChart3 className="w-6 h-6 mx-auto mb-2 text-primary" />
                <p className="text-2xl font-bold">{completedSessions}</p>
                <p className="text-sm text-muted-foreground">Sessions</p>
              </CardContent>
            </Card>
            <Card className="bg-secondary/50">
              <CardContent className="pt-4 text-center">
                <Brain className="w-6 h-6 mx-auto mb-2 text-primary" />
                <p className="text-2xl font-bold">{Math.floor(totalFocusTime / 60)}</p>
                <p className="text-sm text-muted-foreground">Focus Minutes</p>
              </CardContent>
            </Card>
            <Card className="bg-secondary/50">
              <CardContent className="pt-4 text-center">
                <Coffee className="w-6 h-6 mx-auto mb-2 text-primary" />
                <p className="text-2xl font-bold">{sessionsUntilLongBreak - (completedSessions % sessionsUntilLongBreak)}</p>
                <p className="text-sm text-muted-foreground">Until Long Break</p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-secondary/30">
            <CardContent className="pt-6 space-y-4">
              <h3 className="font-semibold">Timer Settings</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Focus Duration</Label>
                    <span className="text-sm text-muted-foreground">{focusDuration} min</span>
                  </div>
                  <Slider
                    value={[focusDuration]}
                    onValueChange={([v]) => {
                      setFocusDuration(v);
                      if (mode === "focus" && !isRunning) setTimeLeft(v * 60);
                    }}
                    min={5}
                    max={60}
                    step={5}
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Short Break</Label>
                    <span className="text-sm text-muted-foreground">{shortBreakDuration} min</span>
                  </div>
                  <Slider
                    value={[shortBreakDuration]}
                    onValueChange={([v]) => {
                      setShortBreakDuration(v);
                      if (mode === "shortBreak" && !isRunning) setTimeLeft(v * 60);
                    }}
                    min={1}
                    max={15}
                    step={1}
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Long Break</Label>
                    <span className="text-sm text-muted-foreground">{longBreakDuration} min</span>
                  </div>
                  <Slider
                    value={[longBreakDuration]}
                    onValueChange={([v]) => {
                      setLongBreakDuration(v);
                      if (mode === "longBreak" && !isRunning) setTimeLeft(v * 60);
                    }}
                    min={10}
                    max={30}
                    step={5}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default FocusTimer;
