import { useState } from "react";
import { format, parse, isValid } from "date-fns";
import { Calendar, Copy, Check, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const formatOptions = [
  { label: "ISO 8601", format: "yyyy-MM-dd'T'HH:mm:ss.SSSxxx", example: "2024-01-30T14:30:00.000+00:00" },
  { label: "Full Date", format: "EEEE, MMMM do, yyyy", example: "Tuesday, January 30th, 2024" },
  { label: "US Format", format: "MM/dd/yyyy", example: "01/30/2024" },
  { label: "EU Format", format: "dd/MM/yyyy", example: "30/01/2024" },
  { label: "Short Date", format: "MMM d, yyyy", example: "Jan 30, 2024" },
  { label: "Long Date", format: "MMMM d, yyyy", example: "January 30, 2024" },
  { label: "Time 12h", format: "h:mm:ss a", example: "2:30:00 PM" },
  { label: "Time 24h", format: "HH:mm:ss", example: "14:30:00" },
  { label: "Date & Time", format: "yyyy-MM-dd HH:mm:ss", example: "2024-01-30 14:30:00" },
  { label: "RFC 2822", format: "EEE, dd MMM yyyy HH:mm:ss xx", example: "Tue, 30 Jan 2024 14:30:00 +0000" },
  { label: "Unix Timestamp", format: "t", example: "1706621400" },
  { label: "Relative", format: "relative", example: "2 days ago" },
];

const DateFormatter = () => {
  const [inputDate, setInputDate] = useState(new Date().toISOString().slice(0, 16));
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const currentDate = new Date(inputDate);
  const isValidDate = isValid(currentDate);

  const getFormattedDate = (formatStr: string) => {
    if (!isValidDate) return "Invalid date";
    if (formatStr === "t") return Math.floor(currentDate.getTime() / 1000).toString();
    if (formatStr === "relative") {
      const now = new Date();
      const diff = now.getTime() - currentDate.getTime();
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      if (days === 0) return "Today";
      if (days === 1) return "Yesterday";
      if (days > 0) return `${days} days ago`;
      if (days === -1) return "Tomorrow";
      return `In ${Math.abs(days)} days`;
    }
    return format(currentDate, formatStr);
  };

  const copyToClipboard = async (text: string, index: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const setToNow = () => {
    setInputDate(new Date().toISOString().slice(0, 16));
  };

  const faqs = [
    { question: "What date formats are supported?", answer: "Our date formatter supports ISO 8601, US format (MM/DD/YYYY), EU format (DD/MM/YYYY), Unix timestamps, RFC 2822, and many more common date formats used worldwide." },
    { question: "Can I convert Unix timestamps?", answer: "Yes! Enter a date and you'll see the Unix timestamp (seconds since January 1, 1970). You can also use this for epoch time conversions." },
    { question: "Does this work with different timezones?", answer: "The tool uses your browser's local timezone. ISO 8601 format includes timezone offset information for international use." },
  ];

  const howItWorks = [
    { step: 1, title: "Enter Your Date", description: "Input a date using the date-time picker or type it manually in ISO format." },
    { step: 2, title: "View All Formats", description: "Instantly see your date converted to 12+ different formats including ISO, Unix, and regional styles." },
    { step: 3, title: "Copy Any Format", description: "Click the copy button next to any format to copy it to your clipboard." },
  ];

  return (
    <ToolLayout
      title="Date Formatter"
      description="Convert dates between multiple formats including ISO 8601, Unix timestamp, and regional formats"
      category="Converters"
      categoryPath="/category/converters"
      keywords={["date formatter", "date converter", "unix timestamp", "iso 8601", "date format", "timestamp converter"]}
      faqs={faqs}
      howItWorks={howItWorks}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Label htmlFor="input-date">Input Date & Time</Label>
            <Input
              id="input-date"
              type="datetime-local"
              value={inputDate}
              onChange={(e) => setInputDate(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div className="flex items-end">
            <Button onClick={setToNow} variant="outline" className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Set to Now
            </Button>
          </div>
        </div>

        {!isValidDate && (
          <div className="p-4 rounded-lg bg-destructive/10 text-destructive text-sm">
            Please enter a valid date and time.
          </div>
        )}

        <div className="grid gap-3">
          {formatOptions.map((option, index) => {
            const formatted = getFormattedDate(option.format);
            return (
              <Card key={option.label} className="bg-secondary/30">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-muted-foreground mb-1">
                        {option.label}
                      </div>
                      <div className="font-mono text-sm truncate">
                        {formatted}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => copyToClipboard(formatted, index)}
                      className="flex-shrink-0"
                    >
                      {copiedIndex === index ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </ToolLayout>
  );
};

export default DateFormatter;
