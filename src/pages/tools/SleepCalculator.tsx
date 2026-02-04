import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Moon, Sun } from "lucide-react";

const SleepCalculator = () => {
  const [wakeTime, setWakeTime] = useState("07:00");
  const [sleepTimes, setSleepTimes] = useState<string[]>([]);
  const [mode, setMode] = useState<"wake" | "sleep">("wake");
  const [sleepTime, setSleepTime] = useState("22:00");
  const [wakeTimes, setWakeTimes] = useState<string[]>([]);

  const calculateSleepTimes = () => {
    const [hours, minutes] = wakeTime.split(":").map(Number);
    const wakeDate = new Date();
    wakeDate.setHours(hours, minutes, 0, 0);

    const times: string[] = [];
    const cycles = [6, 5, 4, 3]; // Number of 90-min cycles

    cycles.forEach(cycle => {
      const sleepDate = new Date(wakeDate.getTime() - (cycle * 90 + 14) * 60000);
      times.push(sleepDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }));
    });

    setSleepTimes(times);
  };

  const calculateWakeTimes = () => {
    const [hours, minutes] = sleepTime.split(":").map(Number);
    const sleepDate = new Date();
    sleepDate.setHours(hours, minutes, 0, 0);

    const times: string[] = [];
    const cycles = [3, 4, 5, 6]; // Number of 90-min cycles

    cycles.forEach(cycle => {
      const wakeDate = new Date(sleepDate.getTime() + (cycle * 90 + 14) * 60000);
      times.push(wakeDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }));
    });

    setWakeTimes(times);
  };

  return (
    <ToolLayout
      title="Sleep Calculator"
      description="Calculate optimal sleep and wake times based on sleep cycles"
      category="Generators"
      categoryPath="/category/generators"
      keywords={["sleep calculator", "sleep cycles", "wake time", "bedtime calculator"]}
      faqs={[
        { question: "What is a sleep cycle?", answer: "A complete sleep cycle is about 90 minutes, going through all sleep stages." },
        { question: "How many cycles are optimal?", answer: "Most adults need 5-6 cycles (7.5-9 hours) for optimal rest." }
      ]}
      howItWorks={[
        { step: 1, title: "Choose Mode", description: "Select wake-up or bedtime calculation" },
        { step: 2, title: "Enter Time", description: "Set your desired time" },
        { step: 3, title: "Get Times", description: "View optimal sleep/wake times" }
      ]}
    >
      <div className="space-y-8">
        <div className="flex gap-4 justify-center">
          <Button
            variant={mode === "wake" ? "default" : "outline"}
            onClick={() => setMode("wake")}
          >
            <Sun className="w-4 h-4 mr-2" />
            I want to wake up at...
          </Button>
          <Button
            variant={mode === "sleep" ? "default" : "outline"}
            onClick={() => setMode("sleep")}
          >
            <Moon className="w-4 h-4 mr-2" />
            I want to sleep at...
          </Button>
        </div>

        {mode === "wake" ? (
          <div className="max-w-md mx-auto space-y-4">
            <div>
              <Label>Wake Up Time</Label>
              <Input
                type="time"
                value={wakeTime}
                onChange={(e) => setWakeTime(e.target.value)}
                className="mt-2"
              />
            </div>
            <Button onClick={calculateSleepTimes} className="w-full">
              Calculate Bedtimes
            </Button>

            {sleepTimes.length > 0 && (
              <div className="space-y-3 mt-6">
                <p className="text-center text-muted-foreground">Go to bed at:</p>
                {sleepTimes.map((time, i) => (
                  <div key={i} className="p-4 bg-secondary/50 rounded-lg flex justify-between items-center">
                    <span className="text-2xl font-bold">{time}</span>
                    <span className="text-sm text-muted-foreground">
                      {6 - i} cycles ({(6 - i) * 1.5}h sleep)
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-md mx-auto space-y-4">
            <div>
              <Label>Bedtime</Label>
              <Input
                type="time"
                value={sleepTime}
                onChange={(e) => setSleepTime(e.target.value)}
                className="mt-2"
              />
            </div>
            <Button onClick={calculateWakeTimes} className="w-full">
              Calculate Wake Times
            </Button>

            {wakeTimes.length > 0 && (
              <div className="space-y-3 mt-6">
                <p className="text-center text-muted-foreground">Wake up at:</p>
                {wakeTimes.map((time, i) => (
                  <div key={i} className="p-4 bg-secondary/50 rounded-lg flex justify-between items-center">
                    <span className="text-2xl font-bold">{time}</span>
                    <span className="text-sm text-muted-foreground">
                      {i + 3} cycles ({(i + 3) * 1.5}h sleep)
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="p-4 bg-muted/50 rounded-lg text-sm text-center">
          <p className="text-muted-foreground">
            Calculations include 14 minutes to fall asleep. Adjust based on your own experience.
          </p>
        </div>
      </div>
    </ToolLayout>
  );
};

export default SleepCalculator;
