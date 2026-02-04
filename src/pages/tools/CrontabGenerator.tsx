import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Copy, Clock } from "lucide-react";
import { toast } from "sonner";

const presets = [
  { name: "Every minute", cron: "* * * * *" },
  { name: "Every 5 minutes", cron: "*/5 * * * *" },
  { name: "Every hour", cron: "0 * * * *" },
  { name: "Every day at midnight", cron: "0 0 * * *" },
  { name: "Every day at noon", cron: "0 12 * * *" },
  { name: "Every Monday", cron: "0 0 * * 1" },
  { name: "First of month", cron: "0 0 1 * *" },
  { name: "Every Sunday at 2am", cron: "0 2 * * 0" },
];

const CrontabGenerator = () => {
  const [minute, setMinute] = useState("*");
  const [hour, setHour] = useState("*");
  const [dayOfMonth, setDayOfMonth] = useState("*");
  const [month, setMonth] = useState("*");
  const [dayOfWeek, setDayOfWeek] = useState("*");

  const cron = `${minute} ${hour} ${dayOfMonth} ${month} ${dayOfWeek}`;

  const applyPreset = (preset: string) => {
    const parts = preset.split(" ");
    setMinute(parts[0]);
    setHour(parts[1]);
    setDayOfMonth(parts[2]);
    setMonth(parts[3]);
    setDayOfWeek(parts[4]);
  };

  const copy = () => {
    navigator.clipboard.writeText(cron);
    toast.success("Cron expression copied!");
  };

  return (
    <ToolLayout
      title="Crontab Generator"
      description="Generate cron expressions for scheduled tasks"
      category="Developer Tools"
      categoryPath="/category/developer"
      keywords={["crontab generator", "cron expression", "cron job", "task scheduler"]}
      faqs={[
        { question: "What is crontab?", answer: "A time-based job scheduler in Unix systems for automating tasks." },
        { question: "What do the fields mean?", answer: "Minute, Hour, Day of Month, Month, Day of Week (left to right)." }
      ]}
      howItWorks={[
        { step: 1, title: "Set Schedule", description: "Configure each time field or use a preset" },
        { step: 2, title: "Preview", description: "See the generated cron expression" },
        { step: 3, title: "Copy", description: "Use in your crontab file" }
      ]}
    >
      <div className="space-y-6">
        <div>
          <Label>Quick Presets</Label>
          <Select onValueChange={applyPreset}>
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="Select a preset..." />
            </SelectTrigger>
            <SelectContent>
              {presets.map(p => (
                <SelectItem key={p.cron} value={p.cron}>{p.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-5 gap-4">
          <div>
            <Label className="text-xs">Minute (0-59)</Label>
            <Input value={minute} onChange={(e) => setMinute(e.target.value)} className="mt-1 font-mono" />
          </div>
          <div>
            <Label className="text-xs">Hour (0-23)</Label>
            <Input value={hour} onChange={(e) => setHour(e.target.value)} className="mt-1 font-mono" />
          </div>
          <div>
            <Label className="text-xs">Day (1-31)</Label>
            <Input value={dayOfMonth} onChange={(e) => setDayOfMonth(e.target.value)} className="mt-1 font-mono" />
          </div>
          <div>
            <Label className="text-xs">Month (1-12)</Label>
            <Input value={month} onChange={(e) => setMonth(e.target.value)} className="mt-1 font-mono" />
          </div>
          <div>
            <Label className="text-xs">Weekday (0-6)</Label>
            <Input value={dayOfWeek} onChange={(e) => setDayOfWeek(e.target.value)} className="mt-1 font-mono" />
          </div>
        </div>

        <div className="p-6 bg-secondary/50 rounded-lg text-center">
          <p className="text-sm text-muted-foreground mb-2">Generated Cron Expression</p>
          <p className="text-3xl font-bold font-mono">{cron}</p>
          <Button variant="outline" size="sm" onClick={copy} className="mt-4">
            <Copy className="w-4 h-4 mr-2" />
            Copy
          </Button>
        </div>

        <div className="p-4 bg-muted/50 rounded-lg text-sm">
          <h4 className="font-semibold mb-2">Special Characters</h4>
          <ul className="space-y-1 text-muted-foreground">
            <li><code className="text-primary">*</code> - Every value</li>
            <li><code className="text-primary">*/n</code> - Every n units</li>
            <li><code className="text-primary">a-b</code> - Range from a to b</li>
            <li><code className="text-primary">a,b,c</code> - Specific values</li>
          </ul>
        </div>
      </div>
    </ToolLayout>
  );
};

export default CrontabGenerator;
