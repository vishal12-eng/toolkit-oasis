import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const CronParser = () => {
  const [cron, setCron] = useState("0 0 * * *");

  const parsed = useMemo(() => {
    const parts = cron.trim().split(/\s+/);
    if (parts.length < 5) return { error: "Invalid cron expression (need 5 fields)" };

    const [minute, hour, dayOfMonth, month, dayOfWeek] = parts;
    
    const parseField = (field: string, name: string, max: number, names?: string[]): string => {
      if (field === '*') return `every ${name}`;
      if (field.includes('/')) {
        const [_, step] = field.split('/');
        return `every ${step} ${name}s`;
      }
      if (field.includes(',')) return `${name}s ${field}`;
      if (field.includes('-')) {
        const [start, end] = field.split('-');
        return `${name}s ${start} through ${end}`;
      }
      if (names && !isNaN(parseInt(field))) {
        return names[parseInt(field)] || field;
      }
      return `${name} ${field}`;
    };

    const months = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    return {
      minute: parseField(minute, 'minute', 59),
      hour: parseField(hour, 'hour', 23),
      dayOfMonth: parseField(dayOfMonth, 'day', 31),
      month: parseField(month, 'month', 12, months),
      dayOfWeek: parseField(dayOfWeek, 'day of week', 6, days),
      description: generateDescription(minute, hour, dayOfMonth, month, dayOfWeek)
    };
  }, [cron]);

  function generateDescription(min: string, hr: string, dom: string, mon: string, dow: string): string {
    let desc = "Runs ";
    
    if (min === '0' && hr === '0' && dom === '*' && mon === '*' && dow === '*') {
      return "Runs every day at midnight";
    }
    if (min === '0' && hr === '*' && dom === '*' && mon === '*' && dow === '*') {
      return "Runs every hour at minute 0";
    }
    if (min === '*' && hr === '*' && dom === '*' && mon === '*' && dow === '*') {
      return "Runs every minute";
    }
    
    desc += `at ${hr === '*' ? 'every hour' : `${hr}:${min.padStart(2, '0')}`}`;
    if (dow !== '*') desc += ` on ${dow}`;
    if (dom !== '*') desc += ` on day ${dom}`;
    if (mon !== '*') desc += ` in month ${mon}`;
    
    return desc;
  }

  const presets = [
    { label: "Every minute", value: "* * * * *" },
    { label: "Every hour", value: "0 * * * *" },
    { label: "Every day at midnight", value: "0 0 * * *" },
    { label: "Every Monday at 9am", value: "0 9 * * 1" },
    { label: "Every month on 1st", value: "0 0 1 * *" },
  ];

  return (
    <>
      <Helmet>
        <title>Cron Expression Parser - Explain Cron Jobs | ToolBox Pro</title>
        <meta name="description" content="Parse and understand cron expressions. Get human-readable explanations of cron schedules." />
      </Helmet>
      <ToolLayout
        title="Cron Expression Parser"
        description="Parse and explain cron expressions"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["cron", "schedule", "parse", "time"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="cron" className="mb-2 block">Cron Expression</Label>
            <Input
              id="cron"
              value={cron}
              onChange={(e) => setCron(e.target.value)}
              placeholder="* * * * *"
              className="font-mono text-lg"
            />
            <p className="text-sm text-muted-foreground mt-2">
              Format: minute hour day-of-month month day-of-week
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {presets.map(p => (
              <button
                key={p.value}
                onClick={() => setCron(p.value)}
                className="px-3 py-1 text-sm bg-secondary hover:bg-secondary/80 rounded-full transition-colors"
              >
                {p.label}
              </button>
            ))}
          </div>

          {parsed.error ? (
            <div className="p-4 bg-destructive/10 text-destructive rounded-lg">
              {parsed.error}
            </div>
          ) : (
            <div className="p-6 bg-secondary rounded-lg space-y-4">
              <p className="text-lg font-medium text-primary">{parsed.description}</p>
              <div className="grid grid-cols-5 gap-4 text-sm">
                {['Minute', 'Hour', 'Day of Month', 'Month', 'Day of Week'].map((label, i) => (
                  <div key={label} className="text-center">
                    <div className="font-mono text-lg mb-1">{cron.split(/\s+/)[i]}</div>
                    <div className="text-muted-foreground text-xs">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default CronParser;
