import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const DiscordTimestamp = () => {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 16));
  const timestamp = Math.floor(new Date(date).getTime() / 1000);

  const formats = [
    { name: "Short Time", code: `<t:${timestamp}:t>`, example: "9:41 PM" },
    { name: "Long Time", code: `<t:${timestamp}:T>`, example: "9:41:30 PM" },
    { name: "Short Date", code: `<t:${timestamp}:d>`, example: "12/30/2024" },
    { name: "Long Date", code: `<t:${timestamp}:D>`, example: "December 30, 2024" },
    { name: "Short Date/Time", code: `<t:${timestamp}:f>`, example: "December 30, 2024 9:41 PM" },
    { name: "Long Date/Time", code: `<t:${timestamp}:F>`, example: "Monday, December 30, 2024 9:41 PM" },
    { name: "Relative Time", code: `<t:${timestamp}:R>`, example: "in 3 hours" },
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Discord Timestamp Generator - Create Dynamic Timestamps</title>
        <meta name="description" content="Generate Discord timestamps that display in each user's local timezone. Create dynamic time displays for your server." />
      </Helmet>
      <ToolLayout
        title="Discord Timestamp Generator"
        description="Create dynamic timestamps for Discord that adapt to each user's timezone"
        category="Social Media Tools"
        categoryPath="/category/social"
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="datetime">Select Date and Time</Label>
            <Input
              id="datetime"
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground mb-2">Unix Timestamp</p>
              <div className="flex items-center justify-between">
                <code className="text-lg font-mono">{timestamp}</code>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(timestamp.toString())}
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <h3 className="font-semibold">Discord Formats</h3>
            {formats.map((format) => (
              <Card key={format.name}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium">{format.name}</p>
                      <code className="text-sm text-muted-foreground">{format.code}</code>
                      <p className="text-sm text-muted-foreground mt-1">Preview: {format.example}</p>
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => copyToClipboard(format.code)}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default DiscordTimestamp;
