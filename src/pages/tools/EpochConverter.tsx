import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, Clock } from "lucide-react";
import { toast } from "sonner";

const EpochConverter = () => {
  const [epoch, setEpoch] = useState("");
  const [date, setDate] = useState("");
  const [currentEpoch, setCurrentEpoch] = useState(Math.floor(Date.now() / 1000));

  const epochToDate = () => {
    const num = parseInt(epoch);
    if (isNaN(num)) {
      toast.error("Please enter a valid epoch timestamp");
      return;
    }
    const d = new Date(num * 1000);
    setDate(d.toISOString());
    toast.success("Converted to date!");
  };

  const dateToEpoch = () => {
    const d = new Date(date);
    if (isNaN(d.getTime())) {
      toast.error("Please enter a valid date");
      return;
    }
    setEpoch(Math.floor(d.getTime() / 1000).toString());
    toast.success("Converted to epoch!");
  };

  const refreshCurrent = () => {
    setCurrentEpoch(Math.floor(Date.now() / 1000));
  };

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied!");
  };

  return (
    <ToolLayout
      title="Epoch Converter"
      description="Convert between Unix epoch timestamps and human-readable dates"
      category="Developer Tools"
      categoryPath="/category/developer"
      keywords={["epoch converter", "unix timestamp", "timestamp converter", "epoch to date"]}
      faqs={[
        { question: "What is Unix epoch?", answer: "The number of seconds since January 1, 1970 (UTC), used in computing." },
        { question: "Seconds vs milliseconds?", answer: "This tool uses seconds. Divide by 1000 if you have milliseconds." }
      ]}
      howItWorks={[
        { step: 1, title: "Enter Value", description: "Input epoch timestamp or date" },
        { step: 2, title: "Convert", description: "Transform between formats" },
        { step: 3, title: "Copy", description: "Use the converted value" }
      ]}
    >
      <div className="space-y-6">
        <div className="p-4 bg-primary/10 rounded-lg flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Current Epoch</p>
            <p className="text-2xl font-bold font-mono">{currentEpoch}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={refreshCurrent}>
              <Clock className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => copy(currentEpoch.toString())}>
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Label>Epoch Timestamp</Label>
            <Input
              placeholder="1704067200"
              value={epoch}
              onChange={(e) => setEpoch(e.target.value)}
              className="font-mono"
            />
            <Button onClick={epochToDate} className="w-full">
              Convert to Date →
            </Button>
          </div>

          <div className="space-y-4">
            <Label>ISO Date</Label>
            <Input
              type="datetime-local"
              value={date.slice(0, 16)}
              onChange={(e) => setDate(e.target.value)}
            />
            <Button onClick={dateToEpoch} className="w-full">
              ← Convert to Epoch
            </Button>
          </div>
        </div>

        {date && (
          <div className="p-4 bg-secondary/50 rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">Converted Date:</p>
            <p className="font-mono text-lg">{new Date(date).toLocaleString()}</p>
            <p className="font-mono text-sm text-muted-foreground">{date}</p>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default EpochConverter;
