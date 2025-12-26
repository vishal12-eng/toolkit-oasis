import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";

const UnixTimestamp = () => {
  const [timestamp, setTimestamp] = useState(Math.floor(Date.now() / 1000).toString());
  const [dateString, setDateString] = useState("");

  useEffect(() => {
    const ts = parseInt(timestamp);
    if (!isNaN(ts)) {
      const date = new Date(ts * 1000);
      setDateString(date.toISOString());
    }
  }, [timestamp]);

  const handleDateChange = (dateStr: string) => {
    const date = new Date(dateStr);
    if (!isNaN(date.getTime())) {
      setTimestamp(Math.floor(date.getTime() / 1000).toString());
      setDateString(dateStr);
    }
  };

  const setNow = () => {
    setTimestamp(Math.floor(Date.now() / 1000).toString());
  };

  const handleCopy = (value: string) => {
    navigator.clipboard.writeText(value);
    toast.success("Copied to clipboard!");
  };

  const ts = parseInt(timestamp);
  const date = !isNaN(ts) ? new Date(ts * 1000) : null;

  return (
    <>
      <Helmet>
        <title>Unix Timestamp Converter - Convert Timestamps | ToolBox Pro</title>
        <meta name="description" content="Convert Unix timestamps to human-readable dates and vice versa. Free online timestamp converter." />
      </Helmet>
      <ToolLayout
        title="Unix Timestamp Converter"
        description="Convert Unix timestamps"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["unix", "timestamp", "date", "convert"]}
      >
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label htmlFor="timestamp">Unix Timestamp (seconds)</Label>
                <Button variant="ghost" size="sm" onClick={setNow}>
                  <RefreshCw className="w-4 h-4 mr-2" />Now
                </Button>
              </div>
              <div className="flex gap-2">
                <Input
                  id="timestamp"
                  value={timestamp}
                  onChange={(e) => setTimestamp(e.target.value)}
                  className="font-mono"
                />
                <Button variant="secondary" size="icon" onClick={() => handleCopy(timestamp)}>
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div>
              <Label htmlFor="date" className="mb-2 block">ISO Date String</Label>
              <div className="flex gap-2">
                <Input
                  id="date"
                  type="datetime-local"
                  value={date ? date.toISOString().slice(0, 16) : ""}
                  onChange={(e) => handleDateChange(e.target.value)}
                />
              </div>
            </div>
          </div>

          {date && (
            <div className="p-4 bg-secondary rounded-lg space-y-2">
              <p><strong>UTC:</strong> {date.toUTCString()}</p>
              <p><strong>Local:</strong> {date.toLocaleString()}</p>
              <p><strong>ISO:</strong> {date.toISOString()}</p>
              <p><strong>Milliseconds:</strong> {ts * 1000}</p>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default UnixTimestamp;
