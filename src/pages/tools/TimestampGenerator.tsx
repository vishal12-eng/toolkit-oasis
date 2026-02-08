import { useState, useEffect } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Copy, Clock } from "lucide-react";
import { toast } from "sonner";

const TimestampGenerator = () => {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);

  const copy = (text: string) => { navigator.clipboard.writeText(text); toast.success("Copied!"); };
  const d = new Date(now);
  const formats = [
    { label: "Unix (seconds)", value: Math.floor(now / 1000).toString() },
    { label: "Unix (milliseconds)", value: now.toString() },
    { label: "ISO 8601", value: d.toISOString() },
    { label: "UTC String", value: d.toUTCString() },
    { label: "Local Date", value: d.toLocaleDateString() },
    { label: "Local Time", value: d.toLocaleTimeString() },
    { label: "RFC 2822", value: d.toUTCString() },
    { label: "Date + Time", value: d.toLocaleString() },
  ];

  return (
    <ToolLayout title="Timestamp Generator" description="Generate current timestamps in multiple formats with live updates" category="Developer Tools" categoryPath="/category/developer" keywords={["timestamp generator", "unix timestamp", "iso 8601", "date format"]} faqs={[
      { question: "What is a Unix timestamp?", answer: "A Unix timestamp is the number of seconds (or milliseconds) that have elapsed since January 1, 1970, at 00:00:00 UTC. It's widely used in programming for storing and comparing dates." },
      { question: "What is ISO 8601?", answer: "ISO 8601 is an international standard for date and time representation. It uses the format YYYY-MM-DDTHH:MM:SS.sssZ, where Z indicates UTC. It's the most recommended format for data interchange." },
      { question: "Why do developers use timestamps?", answer: "Timestamps are timezone-independent, easy to sort and compare, compact to store, and universally understood by programming languages. They eliminate ambiguity in date representation." },
      { question: "What's the difference between seconds and milliseconds?", answer: "Unix traditionally uses seconds (10 digits), while JavaScript and many modern systems use milliseconds (13 digits). Milliseconds provide more precision for time-sensitive operations." },
      { question: "Do timestamps update in real time?", answer: "Yes, this tool shows a live-updating timestamp that refreshes every second, so you always see the current time in all formats." }
    ]} howItWorks={[
      { step: 1, title: "Open the Tool", description: "The current timestamp is automatically generated in multiple formats and updates every second." },
      { step: 2, title: "Choose Format", description: "View the current time as Unix seconds, milliseconds, ISO 8601, UTC string, and local date/time." },
      { step: 3, title: "Copy & Use", description: "Click the copy button next to any format to copy it to your clipboard for use in your code or API." }
    ]}>
      <div className="space-y-4">
        <div className="flex items-center gap-3 mb-2"><Clock className="w-6 h-6 text-primary animate-pulse" /><span className="text-lg font-semibold">Live Timestamps</span></div>
        <div className="space-y-3">
          {formats.map(f => (
            <div key={f.label} className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 border border-border/50 gap-4">
              <div className="min-w-0"><span className="text-xs text-muted-foreground block">{f.label}</span><span className="font-mono text-sm break-all">{f.value}</span></div>
              <Button variant="ghost" size="icon" onClick={() => copy(f.value)} className="shrink-0"><Copy className="w-4 h-4" /></Button>
            </div>
          ))}
        </div>
      </div>
    </ToolLayout>
  );
};

export default TimestampGenerator;
