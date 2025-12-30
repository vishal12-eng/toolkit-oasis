import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const DateConverter = () => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const d = new Date(date);
  const formats = [
    { name: "ISO 8601", value: d.toISOString() },
    { name: "US Format", value: d.toLocaleDateString('en-US') },
    { name: "UK Format", value: d.toLocaleDateString('en-GB') },
    { name: "Long Date", value: d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) },
    { name: "Short Date", value: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) },
    { name: "Unix Timestamp", value: String(Math.floor(d.getTime() / 1000)) },
    { name: "RFC 2822", value: d.toUTCString() },
    { name: "YYYY-MM-DD", value: date },
    { name: "DD/MM/YYYY", value: `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}` },
    { name: "MM/DD/YYYY", value: `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}/${d.getFullYear()}` },
  ];

  return (
    <>
      <Helmet><title>Date Format Converter</title></Helmet>
      <ToolLayout title="Date Format Converter" description="Convert dates between different formats" category="Unit Converters" categoryPath="/category/converters">
        <div className="space-y-6">
          <div><Label>Select Date</Label><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
          <Card><CardContent className="p-4">
            <div className="space-y-3">
              {formats.map(f => (
                <div key={f.name} className="flex justify-between items-center py-2 border-b last:border-0">
                  <span className="text-muted-foreground">{f.name}</span>
                  <code className="font-mono text-sm">{f.value}</code>
                </div>
              ))}
            </div>
          </CardContent></Card>
        </div>
      </ToolLayout>
    </>
  );
};
export default DateConverter;
